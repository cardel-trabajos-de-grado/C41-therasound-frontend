import { getUserToken } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const token = await getUserToken();
  console.debug("Fetching playlist with Token:", token);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const playlist = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/playlists/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (playlist.ok) {
      const playlistData = await playlist.json();
      return NextResponse.json(playlistData);
    }

    console.error("Error fetching playlist:", playlist.statusText);
    return NextResponse.json(
      { error: "Failed to fetch playlist" },
      { status: playlist.status }
    );
  } catch (error) {
    console.error("Error fetching playlist:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
