import { env } from "@/lib/env";
import { getUserToken, invalidateUserCache } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  const token = await getUserToken();

  if (!token) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }
  const body = await request.json();
  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_API_URL}/user/preferences/artists/disliked`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error updating disliked artists:", errorData);
      return NextResponse.json(
        {
          error: `Error al actualizar las preferencias de artistas: ${errorData.message || "Error desconocido"}`,
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    invalidateUserCache();

    return NextResponse.json({ status: 200, success: true, data });
  } catch (error) {
    console.error("Unexpected error:", error);

    const errorMessage =
      error instanceof Error
        ? error.message
        : "Error inesperado al actualizar las preferencias de artistas";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
