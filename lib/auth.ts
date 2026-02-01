import { cookies } from "next/headers";

/**
 * Obtiene los datos del usuario autenticado desde el servidor
 * Los datos se cachean por 1 hora en el servidor
 * @returns Datos del usuario o null si no está autenticado
 */
export async function getUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    // Llamar a /api/auth/me que maneja el caché automáticamente
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/auth/me`, {
      headers: {
        Cookie: `token=${token}`,
      },
      cache: "no-store", // No cachear en el cliente
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.success ? data.user : null;
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  }
}

/**
 * Verifica si el usuario está autenticado
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getUser();
  return user !== null;
}
