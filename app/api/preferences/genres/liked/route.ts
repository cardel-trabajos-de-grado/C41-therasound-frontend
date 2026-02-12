import { env } from "@/lib/env";
import { getAuthToken, invalidateUserCache } from "@/lib/session";
import axios from "axios";

export async function PATCH(request: Request) {
  const token = await getAuthToken();

  if (!token) {
    return new Response(JSON.stringify({ error: "No autenticado" }), { status: 401 });
  }
  const body = await request.json();
  try {
    const response = await axios.patch(
      `${env.NEXT_PUBLIC_API_URL}/user/preferences/genres/liked`,
      { genres: body.genres },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Limpiar el caché del usuario para forzar una recarga en la próxima petición
    invalidateUserCache();

    return new Response(JSON.stringify(response.data), { status: 200 });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "Error updating liked genres:",
        error.response?.data || error.message
      );
      return new Response(
        JSON.stringify({ error: "Error al actualizar las preferencias de géneros" }),
        {
          status: error.response?.status || 500,
        }
      );
    } else {
      console.error("Unexpected error:", error);
      return new Response(
        JSON.stringify({
          error: "Error inesperado al actualizar las preferencias de géneros",
        }),
        { status: 500 }
      );
    }
  }
}
