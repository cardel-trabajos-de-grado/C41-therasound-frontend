import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { IProfileResponse } from "@/models/auth/responses";
import { NextResponse } from "next/server";

/**
 * API route ligera para verificar si el usuario tiene preferencias configuradas
 * Usada por el middleware para redirigir usuarios sin preferencias
 */
export async function GET() {
  console.log("Checking user preferences...");
  try {
    const token = await getUserToken();

    if (!token) {
      return NextResponse.json(
        { hasPreferences: false, error: "No autenticado" },
        { status: 401 }
      );
    }

    // Obtener datos del usuario de la API
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      console.error("Error fetching user data:", response.statusText);
      return NextResponse.json(
        { hasPreferences: false, error: "Error al obtener datos del usuario" },
        { status: 500 }
      );
    }

    const userData: IProfileResponse = await response.json();

    // Verificar si tiene géneros configurados
    const hasPreferences =
      userData.preferences?.likes.genres && userData.preferences.likes.genres.length > 0;

    return NextResponse.json(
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
    return NextResponse.json({ hasPreferences: true }, { status: 200 });
  }
}
