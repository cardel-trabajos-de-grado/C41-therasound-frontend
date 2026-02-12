import { env } from "@/lib/env";
import { getAuthToken } from "@/lib/session";
import axios from "axios";

export async function POST(request: Request) {
  const token = await getAuthToken();

  if (!token) {
    return new Response(JSON.stringify({ success: false, message: "No autenticado" }), {
      status: 401,
    });
  }

  try {
    const body = await request.json();
    const response = await axios.post(
      `${env.NEXT_PUBLIC_API_URL}/playlists/generate`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return Response.json({ success: true, data: response.data });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status || 500;
      const message = error.response?.data?.message || "Error en el servidor";
      return Response.json({ success: false, message }, { status });
    }
    console.error(error);
    return Response.json(
      { success: false, message: "Error desconocido" },
      { status: 500 }
    );
  }
}
