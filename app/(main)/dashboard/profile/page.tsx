import { getSpotifySession, getUserSession } from "@/lib/session";
import { SpotifyIcon } from "@/ui/icons/SpotifyIcon";
import { Action, Heading } from "@/ui/typography";
import {
  ChevronRightIcon,
  LockIcon,
  LogOutIcon,
  SettingsIcon,
  Trash2Icon,
  UserIcon,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Perfil",
  description:
    "Gestiona tu perfil de usuario en TheraSound. Actualiza tu información personal, ajusta tus preferencias de contenido y mantén tu cuenta segura. Personaliza tu experiencia musical y disfruta de recomendaciones adaptadas a tus gustos.",
};

export default async function ProfilePage() {
  const { user } = await getUserSession();
  const spotifySession = await getSpotifySession();

  const sections = [
    {
      icon: UserIcon,
      title: "Información Personal",
      url: "/dashboard/profile/personal-info",
    },
    {
      icon: LockIcon,
      title: "Cambiar Contraseña",
      url: "/dashboard/profile/personal-info#change-password",
    },
    {
      icon: SettingsIcon,
      title: "Preferencias de Contenido",
      url: "/dashboard/profile/content-preferences",
    },
    {
      icon: LogOutIcon,
      title: "Cerrar Sesión",
      url: "/api/auth/logout",
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between gap-8 py-10">
      <div className="flex flex-col items-center gap-4">
        <figure className="flex aspect-square w-24 items-center justify-center rounded-full bg-linear-to-tr from-primary to-accent text-2xl font-bold lg:text-4xl">
          {user.name[0].toUpperCase()}
        </figure>
        <div className="text-center">
          <Heading level={2} size={4}>
            {user.name}
          </Heading>
          <span className="text-muted-foreground">{user.email}</span>
        </div>
      </div>

      <nav className="overflow-hidden rounded-2xl border border-border bg-secondary/30 text-lg font-light">
        {spotifySession && (
          <div className="flex items-center gap-4 border-b border-border px-6 py-3 text-foreground transition-colors last:border-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1DB954]/15">
                <SpotifyIcon />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {spotifySession.profile.display_name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {spotifySession.profile.email}
                </p>
              </div>
            </div>

            <Action
              as="button"
              variant="outline"
              size="sm"
              className="-mr-2 ml-auto gap-2 border-destructive/40 bg-transparent px-2 text-destructive hover:bg-destructive/10 hover:text-destructive focus:ring-destructive/40"
            >
              <LogOutIcon className="h-4 w-4" />
            </Action>
          </div>
        )}

        {sections.map(({ icon: Icon, ...section }) => (
          <Link
            key={section.url}
            href={`${section.url}`}
            className="flex items-center gap-4 border-b border-border px-6 py-3 text-foreground transition-colors last:border-0 hover:bg-secondary"
          >
            <span className="flex w-10 justify-center">
              <Icon className="h-5 w-5 text-muted-foreground" />
            </span>
            {section.title}
            <ChevronRightIcon className="ml-auto" />
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-transparent px-6 py-3 text-destructive/70 transition-colors hover:border-destructive hover:bg-destructive/10"
      >
        <Trash2Icon />
        Eliminar Cuenta
      </button>
    </div>
  );
}
