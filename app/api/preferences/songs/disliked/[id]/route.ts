import { env } from "@/lib/env";
import { getUserToken, invalidateUserCache } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: songId } = await params;
  const token = await getUserToken();

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const response = await fetch(
    `${env.NEXT_PUBLIC_API_URL}/user/preferences/songs/${songId}/disliked`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    return NextResponse.json(
      { success: false, message: errorData.message || "Error en el servidor" },
      { status: response.status }
    );
  }

  const data = await response.json();
  invalidateUserCache();

  return NextResponse.json({
    message: `Toggled dislike for song ${songId}`,
    success: true,
    data,
  });
}
