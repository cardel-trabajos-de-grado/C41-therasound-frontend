import { env } from "@/lib/env";
import { setSpotifySession, SPOTIFY_STATE_KEY } from "@/lib/session";
import { ISpotifyProfileReq } from "@/models/spotify/requests";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  // Si Spotify devuelve un error (ej: usuario rechazó la autorización)
  if (error) {
    redirect(
      `${env.NEXT_PUBLIC_APP_URL}/dashboard/spotify-error?error=${error}&message=${encodeURIComponent(searchParams.get("error_description") || "El usuario rechazó la autorización")}`
    );
  }

  const cookieStore = await cookies();
  const storedState = cookieStore.get(SPOTIFY_STATE_KEY)?.value;

  console.debug("Spotify callback received with code:", code, "and state:", state);

  // Verificar que el state coincide
  if (!state || state !== storedState) {
    redirect(
      `${env.NEXT_PUBLIC_APP_URL}/dashboard/spotify-error?error=state_mismatch&message=State%20no%20coincide`
    );
  }

  // Intercambiar el code por un access token
  const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        Buffer.from(
          process.env.SPOTIFY_CLIENT_ID + ":" + process.env.SPOTIFY_CLIENT_SECRET
        ).toString("base64"),
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: code!,
      redirect_uri: `${env.NEXT_PUBLIC_APP_URL}/api/spotify/callback`,
    }),
  });

  const tokenData = await tokenResponse.json();

  if (!tokenResponse.ok) {
    console.error("Error fetching Spotify token:", tokenData);
    redirect(
      `${env.NEXT_PUBLIC_APP_URL}/dashboard/spotify-error?error=token_error&message=${encodeURIComponent(tokenData.error_description || "Error desconocido")}`
    );
  }

  const profileResponse = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
    },
  });

  if (!profileResponse.ok) {
    console.error("Error fetching Spotify profile:", await profileResponse.text());
    redirect(
      `${env.NEXT_PUBLIC_APP_URL}/dashboard/spotify-error?error=profile_error&message=No%20se%20pudo%20obtener%20el%20perfil%20de%20Spotify`
    );
  }

  const profileData: ISpotifyProfileReq = await profileResponse.json();

  const spotifySession = {
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token,
    expires_at: Date.now() + tokenData.expires_in * 1000,
    profile: profileData,
  };

  // Eliminar el state temporal
  cookieStore.delete("spotify_auth_state");

  await setSpotifySession(spotifySession);

  redirect(`${env.NEXT_PUBLIC_APP_URL}/dashboard`);
}
