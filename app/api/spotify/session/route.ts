import { getValidSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const spotifySession = await getValidSpotifySession();

  if (spotifySession) {
    return new NextResponse(JSON.stringify(spotifySession), {
      headers: { "Content-Type": "application/json" },
    });
  }

  return new NextResponse(JSON.stringify({ error: "No Spotify session found" }), {
    status: 401,
    headers: { "Content-Type": "application/json" },
  });
}
