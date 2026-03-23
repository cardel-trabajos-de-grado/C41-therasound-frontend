import { getValidSpotifySession, setSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const result = await getValidSpotifySession();

  if (!result) {
    return new NextResponse(JSON.stringify({ error: "No Spotify session found" }), {
      status: 401,
    });
  }

  const { session } = result;

  const res = new NextResponse(JSON.stringify(session.profile), {
    status: 200,
  });

  if (result.refreshed) setSpotifySession(session, res);

  return res;
}
