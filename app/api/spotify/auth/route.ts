import { env } from "@/lib/env";
import { getValidSpotifySession, SPOTIFY_STATE_KEY } from "@/lib/session";
import { NextResponse } from "next/server";

function generateRandomString(length: number) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function GET() {
  // Si ya existe una sesión activa, no redirigir a Spotify
  const existingSession = await getValidSpotifySession();
  if (existingSession && existingSession.session) {
    return NextResponse.redirect(`${env.NEXT_PUBLIC_APP_URL}/dashboard`);
  }

  const scope = "streaming user-read-email user-read-private";
  const state = generateRandomString(16);

  // Guardar el state para verificarlo en el callback
  const response = NextResponse.redirect(
    "https://accounts.spotify.com/authorize/?" +
      new URLSearchParams({
        show_dialog: "true",
        response_type: "code",
        client_id: process.env.SPOTIFY_CLIENT_ID!,
        scope,
        redirect_uri: `${env.NEXT_PUBLIC_APP_URL}/api/spotify/callback`,
        state,
      }).toString()
  );

  response.cookies.set(SPOTIFY_STATE_KEY, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 10, // 10 minutos para completar el login
  });

  return response;
}
