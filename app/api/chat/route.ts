import axios from "axios";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!API_URL) {
    return Response.json(
      { success: false, message: "API_URL no está configurada" },
      { status: 500 },
    );
  }

  if (!token) {
    return Response.json(
      { success: false, message: "No autenticado" },
      { status: 401 },
    );
  }

  try {
    const body = await request.json();
    const response = await axios.post(`${API_URL}/chatbot/response`, body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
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
      { status: 500 },
    );
  }
}
