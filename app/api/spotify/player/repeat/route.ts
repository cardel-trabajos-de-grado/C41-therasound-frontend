import { SPOTIFY_ENDPOINT } from "@/lib/constants/spotify";
import { getValidSpotifySession, setSpotifySession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  const result = await getValidSpotifySession();

  if (!result || !result.session) {
    return new Response(JSON.stringify({ error: "No Spotify session found" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { session } = result;
  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");

  const response = await fetch(`${SPOTIFY_ENDPOINT}/me/player/repeat?state=${state}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    console.error("Spotify repeat API request failed", {
      status: response.status,
      statusText: response.statusText,
    });
  }
  const res = new NextResponse(null, { status: response.status });

  if (result.refreshed) setSpotifySession(session, res);

  return res;
}
