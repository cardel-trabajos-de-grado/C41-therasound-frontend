import { cookies } from "next/headers";
import { clearCachedUser } from "@/lib/user-cache";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    // Limpiar caché del usuario
    if (token) {
      clearCachedUser(token);
    }

    // Eliminar cookie del token
    cookieStore.delete("token");

    return Response.json({ success: true, message: "Sesión cerrada" });
  } catch (error) {
    return Response.json(
      { success: false, message: "Error al cerrar sesión" },
      { status: 500 },
    );
  }
}
