import { env } from "@/lib/env";
import { getUserToken, invalidateUserCache } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  const token = await getUserToken();

  if (!token) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: await request.text(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return new NextResponse(
        JSON.stringify({ message: errorData.message || "Error updating profile" }),
        { status: response.status }
      );
    }

    const responseData = await response.json();
    invalidateUserCache();
    return NextResponse.json(responseData);
  } catch (error) {
    console.error("Error updating profile:", error);
    return new NextResponse(
      JSON.stringify({
        message: error instanceof Error ? error.message : "Unknown error",
      }),
      { status: 500 }
    );
  }
}
