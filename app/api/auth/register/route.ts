import { cookies } from "next/headers";
import axios from "axios";
import { setCachedUser } from "@/lib/user-cache";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request: Request) {
  if (!API_URL) {
    return Response.json(
      { success: false, message: "API_URL no está configurada" },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();

    // Llamar a tu API externa
    const response = await axios.post(`${API_URL}/auth/register`, body);

    const { accessToken, ...user } = response.data;

    // Guardar token en cookie (httpOnly para seguridad)
    // Token dura más tiempo, pero los datos se refrescan cada 1h
    const cookieStore = await cookies();
    cookieStore.set("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 días
      path: "/",
    });

    // Cachear datos del usuario (1 hora)
    setCachedUser(accessToken, user);

    return Response.json({ success: true, user, redirectTo: "/dashboard" });
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status || 500;
      const message = error.response?.data?.message || "Error en el servidor";
      return Response.json({ success: false, message }, { status });
    }

    return Response.json(
      { success: false, message: "Error desconocido" },
      { status: 500 },
    );
  }
}
