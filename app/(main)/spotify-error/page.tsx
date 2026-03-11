import { getUserSession } from "@/lib/session";
import { SPOTIFY_ERROR_CONFIGS } from "@/lib/spotify-error";
import { Action } from "@/ui/typography/Action";
import { Heading } from "@/ui/typography/Heading";
import { AlertCircle, Home, Music, RefreshCw, ShieldAlert } from "lucide-react";
import { redirect } from "next/navigation";

interface SpotifyErrorPageProps {
  searchParams: Promise<{
    code?: string;
  }>;
}

export default async function SpotifyErrorPage({ searchParams }: SpotifyErrorPageProps) {
  // Verificar que el usuario esté autenticado
  const session = await getUserSession();

  if (!session) {
    redirect("/login");
  }

  // Get error code from search params
  const params = await searchParams;
  const errorCode = params.code || "unknown";

  // Look up error info from config
  const errorConfig = SPOTIFY_ERROR_CONFIGS[errorCode] || SPOTIFY_ERROR_CONFIGS.unknown;
  const displayError = {
    code: errorCode,
    ...errorConfig,
  };

  // Determine if error is critical (requires reconnection) or informational
  const isCriticalError = ["token_error", "profile_error", "state_mismatch"].includes(
    displayError.code
  );
  const isPremiumError = displayError.code === "not_premium";

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-4">
      <div className="w-full max-w-3xl space-y-8">
        {/* Header Section */}
        <section className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse rounded-2xl bg-destructive/20 blur-2xl" />
              <div className="relative flex items-center justify-center rounded-2xl bg-linear-to-br from-destructive/30 to-destructive/10 p-6 backdrop-blur-sm">
                {isPremiumError ? (
                  <Music className="h-16 w-16 text-destructive" strokeWidth={1.5} />
                ) : (
                  <AlertCircle className="h-16 w-16 text-destructive" strokeWidth={1.5} />
                )}
              </div>
            </div>
            <div className="space-y-2 text-center">
              <Heading level={1} size={2} className="justify-center text-foreground">
                {displayError.title}
              </Heading>
              <p className="text-xl text-muted-foreground">{displayError.description}</p>
            </div>
          </div>

          {/* Error Code Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/10 px-4 py-2 backdrop-blur-sm">
              <ShieldAlert className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">
                Código: {displayError.code}
              </span>
            </div>
          </div>
        </section>

        {/* Action Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Primary Action Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-linear-to-bl from-primary/20 to-transparent transition-all duration-300 group-hover:from-primary/30" />

            <div className="relative space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/30">
                <RefreshCw className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-180" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-foreground">
                  {isPremiumError ? "Actualizar a Premium" : "Reintentar conexión"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isPremiumError
                    ? "Actualiza tu cuenta de Spotify para continuar"
                    : "Intenta conectar tu cuenta de Spotify nuevamente"}
                </p>
              </div>
              <Action
                as="link"
                href={
                  isPremiumError ? "https://www.spotify.com/premium" : "/api/spotify/auth"
                }
                size="sm"
                className="relative z-10"
                target={isPremiumError ? "_blank" : undefined}
              >
                {isPremiumError ? "Ir a Spotify Premium" : "Conectar Spotify"}
              </Action>
            </div>
          </div>

          {/* Secondary Action Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-linear-to-bl from-accent/20 to-transparent transition-all duration-300 group-hover:from-accent/30" />

            <div className="relative space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-accent/30">
                <Home className="h-7 w-7 text-accent" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-foreground">
                  Volver al inicio
                </h3>
                <p className="text-sm text-muted-foreground">
                  Regresa al dashboard principal
                </p>
              </div>
              <Action
                as="link"
                href="/dashboard"
                variant="secondary"
                size="sm"
                className="relative z-10"
              >
                Ir al dashboard
              </Action>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="overflow-hidden rounded-xl border border-border/50 bg-linear-to-br from-card/50 to-card/30 p-6 backdrop-blur-sm">
          <div className="flex gap-4">
            <div className="shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Music className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground">
                {isCriticalError ? "¿Por qué ocurrió esto?" : "Información importante"}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {isCriticalError ? (
                  <>
                    Este error ocurre durante el proceso de autenticación con Spotify.
                    Asegúrate de seguir todos los pasos correctamente y de autorizar los
                    permisos necesarios.
                  </>
                ) : isPremiumError ? (
                  <>
                    TheraSound requiere una cuenta Spotify Premium para reproducir música
                    completa. Esta es una limitación de la API de Spotify.
                  </>
                ) : (
                  <>
                    Spotify es necesario para reproducir música y obtener recomendaciones
                    personalizadas. Sin esta conexión, algunas funciones pueden no estar
                    disponibles.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
