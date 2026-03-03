import { clearSpotifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await clearSpotifySession();
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Error clearing Spotify session:", error);
    return new NextResponse(JSON.stringify({ error: "Failed to log out from Spotify" }), {
      status: 500,
    });
  }
}
