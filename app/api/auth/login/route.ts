// app/api/login/route.ts
import axios from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await axios.post(`${API_URL}/auth/login`, body);
    const { accessToken } = response.data;

    const cookieStore = await cookies();

    cookieStore.set("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return Response.json({
      success: true,
      redirectTo: "/dashboard", // ← Indica dónde redirigir
    });
  } catch (error: unknown) {
    console.error("Error en login:", error);

    if (axios.isAxiosError(error)) {
      const status = error.response?.status || 500;
      const message = error.response?.data?.message || "Error en el servidor";
      return NextResponse.json({ success: false, message }, { status });
    }
    return NextResponse.json(
      { success: false, message: "Error desconocido" },
      { status: 500 }
    );
  }
}
