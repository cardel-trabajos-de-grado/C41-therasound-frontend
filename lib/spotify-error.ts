import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export interface SpotifyErrorInfo {
  code: string;
  title: string;
  description: string;
}

/**
 * Error configurations for different Spotify error cases
 */
export const SPOTIFY_ERROR_CONFIGS: Record<string, Omit<SpotifyErrorInfo, "code">> = {
  access_denied: {
    title: "Acceso denegado",
    description:
      "Cancelaste la autorización de Spotify. Para usar todas las funciones de la aplicación, necesitamos acceso a tu cuenta de Spotify.",
  },
  state_mismatch: {
    title: "Error de seguridad",
    description:
      "No pudimos verificar tu solicitud de autenticación. Por favor, intenta conectar Spotify nuevamente.",
  },
  token_error: {
    title: "Error de autenticación",
    description:
      "Hubo un problema al obtener tu token de acceso de Spotify. Por favor, intenta conectar Spotify nuevamente.",
  },
  profile_error: {
    title: "Error de perfil",
    description:
      "No se pudo obtener tu perfil de Spotify. Por favor, intenta conectar Spotify nuevamente.",
  },
  not_premium: {
    title: "Cuenta Premium requerida",
    description:
      "Tu cuenta debe ser Premium para usar TheraSound. Por favor, actualiza tu cuenta de Spotify.",
  },
  refresh_error: {
    title: "Sesión expirada",
    description:
      "Tu sesión de Spotify ha expirado. Por favor, vuelve a conectar tu cuenta.",
  },
  unknown: {
    title: "Error desconocido",
    description: "Ocurrió un error inesperado al conectar con Spotify.",
  },
};

/**
 * Custom function similar to Next.js notFound() that handles Spotify errors
 * Redirects to the error page with the error code as a query parameter
 *
 * @param errorCode - The error code identifying the type of error
 * @throws {RedirectError} Always redirects to /spotify-error
 */
export function spotifyError(
  errorCode: keyof typeof SPOTIFY_ERROR_CONFIGS
): Promise<never> {
  redirect(`/spotify-error?code=${errorCode}`);
}

/**
 * Middleware-compatible function that creates a NextResponse redirect with error code
 * Use this in middleware since it cannot use the regular spotifyError function
 *
 * @param errorCode - The error code identifying the type of error
 * @param requestUrl - The request URL to redirect from
 * @returns NextResponse with redirect to error page
 */
export function spotifyErrorResponse(
  errorCode: keyof typeof SPOTIFY_ERROR_CONFIGS,
  requestUrl: string
): NextResponse {
  const url = new URL("/spotify-error", requestUrl);
  url.searchParams.set("code", errorCode);
  return NextResponse.redirect(url);
}
