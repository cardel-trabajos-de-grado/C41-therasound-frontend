import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  const token = await getUserToken();

  if (!token) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const data = await request.json();

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/change-password`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return new NextResponse("Failed to change password", { status: response.status });
    }

    return new NextResponse("Password changed successfully", { status: 200 });
  } catch (error) {
    console.error("Error changing password:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new NextResponse("Error changing password: " + message, { status: 500 });
  }
}
