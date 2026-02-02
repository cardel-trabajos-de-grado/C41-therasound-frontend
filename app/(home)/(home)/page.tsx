import { Action } from "@/ui/typography/Action";

export default function HomePage() {
  return (
    <section className="w-full lg:max-w-2xl space-y-6">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-mono text-foreground drop-shadow-lg">
        Donde la{" "}
        <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
          música
        </span>{" "}
        y las{" "}
        <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
          emociones
        </span>{" "}
        se encuentran
      </h1>

      <p className="text-base sm:text-lg leading-relaxed text-foreground">
        Música personalizada por IA para{" "}
        <strong className="text-primary font-semibold">
          mejorar tu estado emocional
        </strong>
        , en cada momento.
      </p>

      <div className="flex gap-4 mt-4">
        <Action as="link" href="/login">
          Iniciar Sesión
        </Action>
        <Action as="link" href="/register" variant="secondary">
          Registrarse
        </Action>
      </div>
    </section>
  );
}
