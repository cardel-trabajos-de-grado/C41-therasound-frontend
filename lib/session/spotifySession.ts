import { ISpotifyProfileReq } from "@/models/spotify/requests";
import { ISpotifySession } from "@/models/spotify/spotify-session.interface";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { env } from "../env";

export const SPOTIFY_SESSION_KEY = "spotify_session";
export const SPOTIFY_STATE_KEY = "spotify_auth_state";

export async function refreshSpotifySession(token: string): Promise<ISpotifySession> {
  const url = "https://accounts.spotify.com/api/token";

  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        Buffer.from(env.SPOTIFY_CLIENT_ID + ":" + env.SPOTIFY_CLIENT_SECRET).toString(
          "base64"
        ),
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: token,
    }),
  };

  const response = await fetch(url, payload);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      "Error refreshing Spotify token" +
        (data.error || "") +
        ": " +
        (data.error_description || "")
    );
  }

  const profileResponse = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${data.access_token}`,
    },
  });

  if (!profileResponse.ok) {
    throw new Error("Error fetching Spotify profile after token refresh");
  }

  const profileData: ISpotifyProfileReq = await profileResponse.json();

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token || token, // Si no se devuelve un nuevo refresh token, seguir usando el anterior
    expires_at: Date.now() + data.expires_in * 1000,
    profile: profileData,
  };
}

export async function getSpotifySession() {
  const cookieStore = await cookies();
  const spotifySession = cookieStore.get(SPOTIFY_SESSION_KEY)?.value;

  if (!spotifySession) {
    console.error("No Spotify session cookie found");
    return null;
  }

  try {
    const sessionData = JSON.parse(spotifySession) as ISpotifySession;
    return sessionData;
  } catch (error) {
    console.error("Invalid Spotify session cookie:", error);
    return null;
  }
}

export async function getValidSpotifySession(): Promise<{
  session: ISpotifySession;
  refreshed: boolean;
} | null> {
  const session = await getSpotifySession();

  if (!session) {
    return null;
  }

  if (session.expires_at > Date.now()) {
    return { session, refreshed: false };
  }

  try {
    const refreshedSession = await refreshSpotifySession(session.refresh_token);
    return { session: refreshedSession, refreshed: true };
  } catch (error) {
    console.error("Error refreshing expired Spotify session:", error);
    return null;
  }
}

/**
 * Set the Spotify session cookie on the given Next.js response.
 *
 * @param sessionData - The Spotify session data to be stored in the cookie.
 * @param res - The NextResponse instance on which the session cookie will be set.
 * @returns void
 */
export function setSpotifySession(sessionData: ISpotifySession, res: NextResponse) {
  res.cookies.set(SPOTIFY_SESSION_KEY, JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function clearSpotifySession(res: NextResponse) {
  res.cookies.delete(SPOTIFY_SESSION_KEY);
  res.cookies.delete(SPOTIFY_STATE_KEY);
}
