import { getUserSession } from "@/lib/session";
import { Action } from "@/ui/typography/Action";
import { Heading } from "@/ui/typography/Heading";
import { AlertCircle, Home, RefreshCw } from "lucide-react";
import { redirect } from "next/navigation";

interface SpotifyErrorPageProps {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
}

const errorMessages: Record<string, { title: string; description: string }> = {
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
  access_denied: {
    title: "Acceso denegado",
    description:
      "Cancelaste la autorización de Spotify. Para usar todas las funciones de la aplicación, necesitamos acceso a tu cuenta de Spotify.",
  },
};

export default async function SpotifyErrorPage({ searchParams }: SpotifyErrorPageProps) {
  // Verificar que el usuario esté autenticado
  const session = await getUserSession();

  if (!session) {
    redirect("/login");
  }

  const params = await searchParams;
  const errorType = params.error || "unknown";
  const customMessage = params.message ? decodeURIComponent(params.message) : null;

  const errorInfo = errorMessages[errorType] || {
    title: "Error desconocido",
    description: customMessage || "Ocurrió un error inesperado al conectar con Spotify.",
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center rounded-xl bg-destructive/20 p-5">
            <AlertCircle className="text-5xl text-destructive" />
          </div>
          <Heading level={2} className="text-foreground">
            {errorInfo.title}
          </Heading>
        </div>

        <p className="text-center text-lg text-foreground/80">{errorInfo.description}</p>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-linear-to-bl from-primary/20 to-transparent" />
          <div className="relative space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
              <RefreshCw className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 text-xl font-semibold text-foreground">
                Reintentar conexión
              </h3>
              <p className="text-sm text-muted-foreground">
                Intenta conectar tu cuenta de Spotify nuevamente
              </p>
            </div>
            <Action as="link" href="/api/spotify/auth" size="sm">
              Conectar Spotify
              <span className="absolute inset-0"></span>
            </Action>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-linear-to-bl from-accent/20 to-transparent" />
          <div className="relative space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
              <Home className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="mb-1 text-xl font-semibold text-foreground">
                Volver al inicio
              </h3>
              <p className="text-sm text-muted-foreground">
                Regresa al dashboard principal
              </p>
            </div>
            <Action as="link" href="/dashboard" variant="secondary" size="sm">
              Ir al dashboard
              <span className="absolute inset-0"></span>
            </Action>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border/50 bg-card/30 p-4 backdrop-blur-sm">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold">Nota:</span> Spotify es necesario para
          reproducir música y obtener recomendaciones personalizadas. Sin esta conexión,
          algunas funciones pueden no estar disponibles.
        </p>
      </div>
    </div>
  );
}
