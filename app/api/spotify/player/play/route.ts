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

  const res = new NextResponse(null, { status: response.status });

  if (result.refreshed) {
    setSpotifySession(result.session, res);
  }
  return res;
}
