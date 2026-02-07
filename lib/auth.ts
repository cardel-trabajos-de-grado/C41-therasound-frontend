import { IAuthResponse } from "@/models/responses/auth-response.interface";
import { cookies } from "next/headers";

/**
 * Obtiene los datos del usuario autenticado desde el servidor
 * Los datos se cachean por 1 hora en el servidor
 * @returns Datos del usuario o null si no está autenticado
 */
export async function getSession(): Promise<IAuthResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("No autenticado");
  }

  // Llamar a /api/auth/me que maneja el caché automáticamente
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
  const response = await fetch(`${baseUrl}/api/auth/me`, {
    headers: {
      Cookie: `token=${token}`,
    },
    cache: "no-store", // No cachear en el cliente
  });

  if (!response.ok) {
    console.error("Error fetching user session:", response.statusText);
    throw new Error("No autenticado");
  }

  const data = await response.json();
  return data.user;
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
