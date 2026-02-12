import { IAuthResponse } from "@/models/responses/auth-response.interface";
import axios from "axios";
import { revalidateTag, unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "./env";

async function fetchUser(token: string) {
  const response = await axios.get(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}

/**
 * Obtiene los datos del usuario autenticado desde el servidor
 * Los datos se cachean por 1 hora en el servidor
 * @returns Datos del usuario o null si no está autenticado
 */
export async function getSession(): Promise<IAuthResponse> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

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
 * Verifica si el usuario está autenticado
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getSession();
  return user !== null;
}

export async function getAuthToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  return token || null;
}

export function invalidateUserCache() {
  revalidateTag("user-data", "max");
}
