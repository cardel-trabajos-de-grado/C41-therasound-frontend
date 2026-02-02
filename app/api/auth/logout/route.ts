import { cookies } from "next/headers";
import { clearCachedUser } from "@/lib/user-cache";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // Limpiar caché del usuario
  if (token) {
    clearCachedUser(token);
  }

  // Eliminar cookie del token
  cookieStore.delete("token");

  return Response.json({
    success: true,
    message: "Sesión cerrada",
    redirectTo: "/",
  });
}
