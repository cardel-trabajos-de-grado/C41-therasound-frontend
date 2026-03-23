import { env } from "@/lib/env";
import { setUserToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { success: false, message: errorData.message || "Error en el servidor" },
        { status: response.status }
      );
    }

    const data = await response.json();

    const res = NextResponse.json({ success: true, message: "Inicio de sesión exitoso" });

    await setUserToken(data.accessToken, res);
    return res;
  } catch (error: unknown) {
    console.error("Login Request Failed: ", error);
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Error desconocido. Inténtalo de nuevo más tarde.",
      },
      { status: 500 }
    );
  }
}
