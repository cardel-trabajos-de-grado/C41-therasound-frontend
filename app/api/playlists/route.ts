import { env } from "@/lib/env";
import { getUserToken, invalidateUserCache } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const token = await getUserToken();
  console.log("User token:", request.cookies.get("token")?.value);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const playlists = await fetch(`${env.NEXT_PUBLIC_API_URL}/playlists`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("Playlists API Response:", playlists);

    if (playlists.ok) {
      const playlistsData = await playlists.json();
      return NextResponse.json(playlistsData);
    }

    console.error("Error fetching playlists:", playlists.statusText);
    return NextResponse.json(
      { error: "Failed to fetch playlists" },
      { status: playlists.status }
    );
  } catch (error) {
    console.error("Error fetching playlists:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const token = await getUserToken();

  if (!token) {
    return NextResponse.json(
      { success: false, message: "No autenticado" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/playlists/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { success: false, message: errorData.message },
        { status: response.status }
      );
    }

    invalidateUserCache();
    const data = await response.json();
    return NextResponse.json({ success: true, data });
  } catch (error) {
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
