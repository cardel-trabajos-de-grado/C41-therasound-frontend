import { SPOTIFY_ENDPOINT } from "@/lib/constants/spotify";
import { getValidSpotifySession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  const session = await getValidSpotifySession();

  if (!session) {
    return new Response(JSON.stringify({ error: "No Spotify session found" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { uris, offset, device_id } = await request.json();

  const response = await fetch(
    `${SPOTIFY_ENDPOINT}/me/player/play?device_id=${device_id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ uris, offset }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    console.error("Spotify API error:", errorData);
    return new Response(JSON.stringify({ error: errorData.error.message }), {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new NextResponse(null, { status: response.status });
}
