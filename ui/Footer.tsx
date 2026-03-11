import { cn } from "@/utils/cn";
import { AudioWaveformIcon, GithubIcon } from "lucide-react";
import Link from "next/link";

interface FooterProps {
  className?: string;
}

const githubProfileUrl = "https://github.com/amg1114";

export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "relative z-10 mt-6 overflow-hidden rounded-3xl border border-border bg-secondary/35 px-5 py-5 backdrop-blur-2xl sm:px-6 sm:py-6",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent" />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-bold text-foreground transition-opacity hover:opacity-90"
          >
            <AudioWaveformIcon className="size-5 text-primary" />
            <span className="text-foreground">TheraSound</span>
          </Link>

          <p className="max-w-2xl text-sm leading-relaxed text-foreground/70 sm:text-base">
            Una experiencia musical pensada para acompañar el bienestar emocional con
            playlists, seguimiento y recomendaciones personalizadas.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-foreground/65 sm:items-end">
          <Link
            href={githubProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/25 px-3 py-2 text-foreground transition-colors hover:border-primary/70 hover:text-primary"
          >
            <GithubIcon className="size-4" />
            <span>@amg1114</span>
          </Link>

          <p>Disenado y desarrollado por Johan Alejandro Moreno Gil.</p>
          <p>© {currentYear} TheraSound. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
