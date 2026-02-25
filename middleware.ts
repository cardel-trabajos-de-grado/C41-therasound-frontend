import { NextRequest, NextResponse } from "next/server";

const PROTECTED_ROUTES = ["/dashboard", "/profile", "/settings", "/playlists"];
const AUTH_ROUTES = ["/login", "/register"];
const PREFERENCES_SETUP_ROUTE = "/dashboard/preferences/select";

function isProtectedRoute(pathname: string) {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
}

function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.includes(pathname);
}

function isPreferencesRoute(pathname: string) {
  return pathname.startsWith(PREFERENCES_SETUP_ROUTE);
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // Si tiene token y está intentando acceder a login/register, redirigir a dashboard
  if (token && isAuthRoute(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Si es ruta protegida y NO tiene token, redirigir a login
  if (isProtectedRoute(pathname) && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Verificar preferencias para rutas del dashboard (excepto la ruta de configuración)
  // if (token && isProtectedRoute(pathname) && !isPreferencesRoute(pathname)) {
  //   try {
  //     const baseUrl = request.nextUrl.origin;
  //     const response = await fetch(`${baseUrl}/api/auth/check-preferences`, {
  //       headers: {
  //         Cookie: `token=${token}`,
  //       },
  //     });

  //     if (response.ok) {
  //       const data = await response.json();

  //       // Si no tiene géneros configurados, redirigir a setup
  //       if (!data.hasPreferences) {
  //         return NextResponse.redirect(new URL(PREFERENCES_SETUP_ROUTE, request.url));
  //       }
  //     }
  //   } catch (error) {
  //     // Si falla la verificación, dejamos pasar (fail open)
  //     console.error("Error checking preferences:", error);
  //   }
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|svg|images).*)",
  ],
};
