import { Action } from "@/ui/typography";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16 lg:py-20">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Content Section */}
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

          {/* Image Section */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-125 xl:h-125">
              <Image
                src="/svg/hero-image.svg"
                alt="TheraSound Hero Image"
                fill
                className="object-contain drop-shadow-2xl animate-pulse-slow"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
