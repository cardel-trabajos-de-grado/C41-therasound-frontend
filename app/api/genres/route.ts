import { env } from "@/lib/env";
import { getAuthToken } from "@/lib/session";
import axios from "axios";

export async function GET() {
  const token = await getAuthToken();

  if (!token) {
    return new Response(JSON.stringify({ error: "No autenticado" }), { status: 401 });
  }

  try {
    const response = await axios.get(`${env.NEXT_PUBLIC_API_URL}/genres`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return new Response(JSON.stringify(response.data), { status: 200 });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Error fetching genres:", error.response?.data || error.message);
      return new Response(JSON.stringify({ error: "Error al obtener los géneros" }), {
        status: error.response?.status || 500,
      });
    } else {
      console.error("Unexpected error:", error);
      return new Response(
        JSON.stringify({ error: "Error inesperado al obtener los géneros" }),
        { status: 500 }
      );
    }
  }
}
