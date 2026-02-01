import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROUTES = ["/login", "/register"];
const AUTH_ROUTES = ["/login", "/register"];

function isPublicRoute(pathname: string) {
  return PUBLIC_ROUTES.includes(pathname);
}

function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.includes(pathname);
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;
  return NextResponse.redirect(new URL("/", request.url));

  // Si está en ruta pública, permitir acceso
  if (isPublicRoute(pathname)) {
    // Si tiene token y está en login/register, redirigir a home
    if (isAuthRoute(pathname)) {
    }
    return NextResponse.next();
  }

  // Si no tiene token y no está en ruta pública, redirigir a login
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Permitir acceso - los datos del usuario se obtendrán de /api/auth/me
  return NextResponse.next();
}
