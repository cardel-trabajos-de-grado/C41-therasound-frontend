import { env } from "@/lib/env";
import { getAuthToken } from "@/lib/session";
import axios from "axios";

/**
 * API route ligera para verificar si el usuario tiene preferencias configuradas
 * Usada por el middleware para redirigir usuarios sin preferencias
 */
export async function GET() {
  try {
    const token = await getAuthToken();

    if (!token) {
      return Response.json(
        { hasPreferences: false, error: "No autenticado" },
        { status: 401 }
      );
    }

    // Obtener datos del usuario de la API
    const response = await axios.get(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const userData = response.data;

    // Verificar si tiene géneros configurados
    const hasPreferences =
      userData?.userPreferences?.likedGenres &&
      userData.userPreferences.likedGenres.length > 0;

    return Response.json(
      { hasPreferences },
      {
        status: 200,
        headers: {
          // Cache por 5 minutos en el edge
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
        },
      }
    );
  } catch (error) {
    console.error("Error checking preferences:", error);
    // En caso de error, asumimos que tiene preferencias (fail open)
    return Response.json({ hasPreferences: true }, { status: 200 });
  }
}
