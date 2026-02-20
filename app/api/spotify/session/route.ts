import { getSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const spotifySession = await getSpotifySession();

  if (spotifySession) {
    return new NextResponse(
      JSON.stringify({ access_token: spotifySession.access_token }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  return new NextResponse(JSON.stringify({ error: "No Spotify session found" }), {
    status: 401,
    headers: { "Content-Type": "application/json" },
  });
}
