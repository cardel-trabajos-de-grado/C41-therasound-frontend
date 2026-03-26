import { clearSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = new NextResponse(null, { status: 204 });
    clearSpotifySession(res);
    return res;
  } catch (error) {
    console.error("Error clearing Spotify session:", error);
    return new NextResponse(JSON.stringify({ error: "Failed to log out from Spotify" }), {
      status: 500,
    });
  }
}
