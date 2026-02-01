import { cookies } from "next/headers";
import axios from "axios";
import { getCachedUser, setCachedUser } from "@/lib/user-cache";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function GET() {
  if (!API_URL) {
    return Response.json(
      { success: false, message: "API_URL no está configurada" },
      { status: 500 },
    );
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return Response.json(
        { success: false, message: "No autenticado" },
        { status: 401 },
      );
    }

    // Verificar caché primero
    const cachedUser = getCachedUser(token);
    if (cachedUser) {
      return Response.json({ success: true, user: cachedUser });
    }

    // Si no hay caché, obtener de la API
    const response = await axios.get(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const user = response.data;

    // Guardar en caché (1 hora)
    setCachedUser(token, user);

    return Response.json({ success: true, user });
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status || 500;

      // Si el token expiró o es inválido, limpiar cookie
      if (status === 401) {
        const cookieStore = await cookies();
        cookieStore.delete("token");
      }

      const message = error.response?.data?.message || "Error en el servidor";
      return Response.json({ success: false, message }, { status });
    }

    return Response.json(
      { success: false, message: "Error desconocido" },
      { status: 500 },
    );
  }
}
