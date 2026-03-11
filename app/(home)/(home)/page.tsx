import { Action } from "@/ui/typography/Action";

export default function HomePage() {
  return (
    <section className="w-full space-y-6 max-lg:text-center lg:max-w-2xl">
      <h1 className="font-mono text-4xl font-bold text-foreground drop-shadow-lg sm:text-5xl lg:text-6xl xl:text-7xl">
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

      <p className="text-base leading-relaxed text-foreground sm:text-lg">
        Música personalizada por IA para{" "}
        <strong className="font-semibold text-primary">
          mejorar tu estado emocional
        </strong>
        , en cada momento.
      </p>

      <div className="mt-4 flex gap-4 max-lg:justify-center">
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

export const metadata = {
  title: "Inicio",
  description: "Página de inicio de TheraSound",
};
