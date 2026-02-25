import { IProfileResponse } from "@/models/auth/responses";
import { revalidateTag, unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { env } from "../env";

export const USER_AUTH_TOKEN_COOKIE = "token";

/**
 * Fetches the current user data from the authentication endpoint.
 * @param token - The bearer token for authentication
 * @returns A promise that resolves to the user data object
 * @throws {Error} If the API request fails, includes the response status and error message
 */
export async function fetchUser(token: string): Promise<IProfileResponse> {
  const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Error fetching user data: ${response.statusText}: ${await response.text()}`
    );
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
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(USER_AUTH_TOKEN_COOKIE)?.value;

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

    return await getCachedUser(token);
  } catch {
    redirect("/login");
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
  const token = cookieStore.get(USER_AUTH_TOKEN_COOKIE)?.value;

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
  cookieStore.set(USER_AUTH_TOKEN_COOKIE, token, {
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
}

/**
 * Logs out the current user by clearing authentication cookies and redirecting to the login page.
 *
 * @returns {Promise<NextResponse>} A NextResponse object that redirects to the login page with cleared authentication cookies.
 *
 * @remarks
 * This function removes both the "token" and "spotify_session" cookies from the response.
 * The redirect URL is determined by the NEXT_PUBLIC_APP_URL environment variable.
 */
export async function logOut(): Promise<NextResponse> {
  const response = NextResponse.redirect(`${env.NEXT_PUBLIC_APP_URL}/login`);

  invalidateUserCache(); // Invalidate user cache on logout
  response.cookies.delete(USER_AUTH_TOKEN_COOKIE);
  response.cookies.delete("spotify_session");

  return response;
}
