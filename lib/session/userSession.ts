import { IProfileResponse } from "@/models/auth/responses";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "../env";
import { clearSpotifySession } from "./spotifySession";

export const USER_TOKEN_KEY = "token";

/**
 * Fetches the current user data from the authentication endpoint.
 * @param token - The bearer token for authentication
 * @returns A promise that resolves to the user data object
 */
export async function fetchUser(token: string): Promise<IProfileResponse | null> {
  const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    console.error("Failed to fetch user data:", response.status, await response.text());
    return null;
  }

  return response.json();
}

/**
 * Retrieves the current user session and authentication data.
 *
 * This function fetches the user's authentication token from cookies and retrieves
 * the associated user session information. The result is cached for 1 hour to optimize
 * performance, and the cache can be invalidated using the "user-data" tag.
 *
 * @returns {Promise<IProfileResponse>} A promise that resolves to the user's profile response object
 *
 * @throws {RedirectError} Redirects to "/login" if no authentication token is found in cookies
 * @throws {RedirectError} Redirects to "/login" if an error occurs during user fetching
 *
 * @remarks
 * - Uses Next.js `unstable_cache` for server-side caching with a 1-hour revalidation period
 * - Requires a valid "token" cookie to proceed
 * - Automatically redirects unauthenticated users to the login page
 *
 * @example
 * ```typescript
 * const authResponse = await getUserSession();
 * console.log(authResponse.user);
 * ```
 */
export async function getUserSession(): Promise<IProfileResponse> {
  const token = await getUserToken();

  if (!token) redirect("/login");

  // Usar el sistema de caché de Next.js
  const getCachedUser = unstable_cache(
    fetchUser,
    ["user", token], // cache key
    {
      revalidate: 3600, // 1 hora
      tags: ["user-data"], // tag para invalidar
    }
  );

  try {
    const session = await getCachedUser(token);

    if (!session) {
      redirect("/login");
    }

    return session;
  } catch (error) {
    console.error("Error fetching user session:", error);
    redirect("/api/auth/logout");
  }
}

/**
 * Retrieves the user authentication token from cookies.
 * @returns A promise that resolves to the user's token string if it exists, or null if not found.
 * @throws May throw if there's an error accessing the cookie store.
 * @example
 * ```typescript
 * const token = await getUserToken();
 * if (token) {
 *   // Use token for authenticated requests
 * }
 * ```
 */
export async function getUserToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(USER_TOKEN_KEY)?.value;

  return token || null;
}

/**
 * Sets the user authentication token in cookies and invalidates the user cache.
 *
 * @param {string} token - The authentication token to be stored in cookies.
 * @returns {Promise<void>} A promise that resolves when the token is set and cache is invalidated.
 *
 * @remarks
 * - The token is stored in an HTTP-only cookie for security.
 * - The cookie is configured to be secure in production environments and has a max age of 7 days.
 * - After setting the token, the user cache is invalidated to ensure fresh data on subsequent requests.
 */
export async function setUserToken(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(USER_TOKEN_KEY, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 días
  });

  invalidateUserCache(); // Invalidate user cache when token is set
}

/**
 * Invalidates the user cache by revalidating the "user-data" tag with maximum priority.
 * This clears any cached user data and forces a fresh fetch on the next request.
 */
export function invalidateUserCache() {
  revalidateTag("user-data", "max");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/profile");
  revalidatePath("/dashboard/profile/content-preferences");
  revalidatePath("/dashboard/profile/personal-info");
  revalidatePath("/on-boarding/genres");
}

/**
 * Logs out the current user by clearing authentication cookies.
 *
 * @returns {Promise<void>}
 *
 * @remarks
 * This function removes both the "token" and "spotify_session" cookies and invalidates the user cache.
 * The caller is responsible for handling redirects after logout.
 */
export async function logOut(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(USER_TOKEN_KEY);

  await clearSpotifySession();
}
