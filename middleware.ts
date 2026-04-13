import { NextRequest, NextResponse } from "next/server";
import { env } from "./lib/env";
import {
  refreshSpotifySession,
  setSpotifySession,
  SPOTIFY_SESSION_KEY,
  USER_TOKEN_KEY,
} from "./lib/session";
import { spotifyErrorResponse } from "./lib/spotify-error";
import { ISpotifySession } from "./models/spotify/spotify-session.interface";

const PUBLIC_ROUTES = ["/"];
const AUTH_ROUTES = ["/login", "/register"];
const PREMIUM_REQUIRED_ROUTES = ["/songs", "/dashboard/chat"];
const ONBOARDING_ROUTE = "/on-boarding";
const SPOTIFY_ERROR_ROUTE = "/spotify-error";

// --- Helpers de ruta ---
const isPublicRoute = (path: string) => PUBLIC_ROUTES.some((r) => path === r);
const isAuthRoute = (path: string) => AUTH_ROUTES.includes(path);
const isOnboarding = (path: string) => path.startsWith(ONBOARDING_ROUTE);
const isProtectedRoute = (path: string) => !isPublicRoute(path) && !isAuthRoute(path);
const isSpotifyErrorRoute = (path: string) => path.includes(SPOTIFY_ERROR_ROUTE);
const isPremiumRequiredRoute = (path: string) =>
  PREMIUM_REQUIRED_ROUTES.some((r) => path.startsWith(r));
// --- Helpers de sesión ---
function getSpotifySession(cookie: string | undefined): ISpotifySession | null {
  try {
    return cookie ? JSON.parse(cookie) : null;
  } catch {
    return null;
  }
}

function isSpotifyPremium(session: ISpotifySession): boolean {
  return !["free", "open"].includes(session.profile.product);
}

async function hasPreferencesConfigured(origin: string, token: string): Promise<boolean> {
  console.log("Checking user preferences configuration...");
  try {
    const response = await fetch(`${env.NEXT_PUBLIC_APP_URL}/api/preferences/check`, {
      headers: { Cookie: `token=${token}` },
    });
    if (!response.ok) {
      throw new Error(`Failed to check preferences: ${response.statusText}`);
    }
    const data = await response.json();
    console.log("User preferences check result:", data);
    return data.hasPreferences;
  } catch (error) {
    console.error("Error checking user preferences:", error);
    return true;
  }
}

// --- Middleware ---
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(USER_TOKEN_KEY)?.value;
  let spotifySession = getSpotifySession(request.cookies.get(SPOTIFY_SESSION_KEY)?.value);
  let refreshedSession: ISpotifySession | null = null;

  const redirect = (path: string) => NextResponse.redirect(new URL(path, request.url));

  // 1. Usuario autenticado intentando acceder a login/register
  if (token && isAuthRoute(pathname)) {
    return redirect("/dashboard");
  }

  // 2. Ruta protegida sin token
  if (isProtectedRoute(pathname) && !token) {
    return redirect("/login");
  }

  // 3. Ruta protegida sin sesión de Spotify
  if (isProtectedRoute(pathname) && !isSpotifyErrorRoute(pathname) && !spotifySession) {
    return redirect("/api/spotify/auth");
  }

  if (spotifySession && spotifySession.expires_at < Date.now()) {
    try {
      spotifySession = await refreshSpotifySession(spotifySession.refresh_token);
      refreshedSession = spotifySession;
    } catch (error) {
      console.error("Error refreshing Spotify session in middleware:", error);
      return redirect("/api/spotify/auth");
    }
  }

  // 4. Cuenta Spotify no premium
  if (
    isProtectedRoute(pathname) &&
    isPremiumRequiredRoute(pathname) &&
    !isSpotifyErrorRoute(pathname) &&
    spotifySession &&
    !isSpotifyPremium(spotifySession)
  ) {
    return spotifyErrorResponse("not_premium", request.url);
  }

  // 5. Preferencias no configuradas
  if (token && isProtectedRoute(pathname) && !isOnboarding(pathname)) {
    const hasPreferences = await hasPreferencesConfigured(request.nextUrl.origin, token);
    if (!hasPreferences) return redirect(ONBOARDING_ROUTE);
  }

  const response = NextResponse.next();

  if (refreshedSession) setSpotifySession(refreshedSession, response);

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|svg|images).*)"],
};
