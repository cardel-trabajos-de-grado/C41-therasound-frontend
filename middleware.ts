import { NextRequest, NextResponse } from "next/server";
import {
  refreshSpotifySession,
  SPOTIFY_SESSION_KEY,
  USER_TOKEN_KEY,
} from "./lib/session";
import { ISpotifySession } from "./models/spotify/spotify-session.interface";

const PUBLIC_ROUTES = ["/"];
const AUTH_ROUTES = ["/login", "/register"];
const ONBOARDING_ROUTE = "/on-boarding";

// --- Helpers de ruta ---
const isPublicRoute = (path: string) => PUBLIC_ROUTES.some((r) => path === r);
const isAuthRoute = (path: string) => AUTH_ROUTES.includes(path);
const isOnboarding = (path: string) => path.startsWith(ONBOARDING_ROUTE);
const isProtectedRoute = (path: string) => !isPublicRoute(path) && !isAuthRoute(path);
const isSpotifyErrorRoute = (path: string) => path.startsWith("/spotify-error");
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
  try {
    const response = await fetch(`${origin}/api/preferences/check`, {
      headers: { Cookie: `token=${token}` },
    });
    if (!response.ok) return true; // fail open
    const data = await response.json();
    return data.hasPreferences;
  } catch {
    return true; // fail open
  }
}

// --- Middleware ---
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(USER_TOKEN_KEY)?.value;
  let spotifySession = getSpotifySession(request.cookies.get(SPOTIFY_SESSION_KEY)?.value);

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
    } catch (error) {
      console.error("Error refreshing Spotify session in middleware:", error);
      return redirect("/api/spotify/auth");
    }
  }

  // 4. Cuenta Spotify no premium
  if (
    isProtectedRoute(pathname) &&
    !isSpotifyErrorRoute(pathname) &&
    spotifySession &&
    !isSpotifyPremium(spotifySession)
  ) {
    return redirect(
      "/spotify-error?error=not_premium&message=Tu%20cuenta%20debe%20ser%20Premium%20para%20usar%20TheraSound"
    );
  }

  // 5. Preferencias no configuradas
  if (token && isProtectedRoute(pathname) && !isOnboarding(pathname)) {
    const hasPreferences = await hasPreferencesConfigured(request.nextUrl.origin, token);
    if (!hasPreferences) return redirect(ONBOARDING_ROUTE);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|svg|images).*)"],
};
