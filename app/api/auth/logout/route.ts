import { invalidateUserCache } from "@/lib/session";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // Limpiar caché del usuario
  if (token) {
    invalidateUserCache();
  }

  // Eliminar cookie del token
  cookieStore.delete("token");

  return Response.json({
    success: true,
    message: "Sesión cerrada",
    redirectTo: "/",
  });
}
