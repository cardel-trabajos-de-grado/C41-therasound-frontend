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

  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");

  const response = await fetch(`${SPOTIFY_ENDPOINT}/me/player/repeat?state=${state}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
  });

  console.log("Spotify repeat mode response:", response.status, await response.text());

  return new NextResponse(null, { status: response.status });
}
