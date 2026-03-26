import { getValidSpotifySession, setSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const result = await getValidSpotifySession();

  if (!result) {
    return new NextResponse(JSON.stringify({ error: "No Spotify session found" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const res = new NextResponse(JSON.stringify(result.session), {
    headers: { "Content-Type": "application/json" },
  });

  if (result.refreshed) setSpotifySession(result.session, res);
  return res;
}
