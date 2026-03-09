import { getValidSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getValidSpotifySession();

  if (!session) {
    return new NextResponse(JSON.stringify({ error: "No Spotify session found" }), {
      status: 401,
    });
  }

  return new NextResponse(JSON.stringify(session.profile), {
    status: 200,
  });
}
