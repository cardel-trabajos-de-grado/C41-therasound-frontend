import { env } from "@/lib/env";
import { getUserToken, invalidateUserCache } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const token = await getUserToken();
  if (!token) {
    return NextResponse.json({ error: "No Autorizado" }, { status: 401 });
  }

  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_API_URL}/users/statistics/listened-song`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: await request.text(),
      }
    );
    if (!response.ok) {
      throw new Error(`Failed to register listened song: ${response.statusText}`);
    }

    invalidateUserCache();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error al registrar canción escuchada:", error);
    const message = error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
