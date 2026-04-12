import { getUserSession } from "@/lib/session";
import { Heading } from "@/ui/typography";
import {
  ChevronRightIcon,
  LockIcon,
  LucideIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { DeleteAccount } from "./_partials/DeleteAccount";
import { SpotifySignOut } from "./_partials/SpotifySignOut";
import { LogOut } from "./components/LogOut";

export const metadata: Metadata = {
  title: "Perfil",
  description:
    "Gestiona tu perfil de usuario en TheraSound. Actualiza tu información personal, ajusta tus preferencias de contenido y mantén tu cuenta segura. Personaliza tu experiencia musical y disfruta de recomendaciones adaptadas a tus gustos.",
};

export default async function ProfilePage() {
  const { user } = await getUserSession();

  const sections: { icon: LucideIcon; title: string; url: string; asButton?: boolean }[] =
    [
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
        <SpotifySignOut />

        {sections.map((section) => (
          <SectionLink key={section.title} {...section} />
        ))}
        <LogOut />
      </nav>

      <DeleteAccount />
    </div>
  );
}

function SectionLink({
  title,
  url,
  icon: Icon,
}: {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={url}
      className="flex items-center gap-4 border-b border-border px-6 py-3 text-foreground transition-colors last:border-0 hover:bg-secondary"
    >
      <span className="flex w-10 justify-center">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </span>
      {title}
      <ChevronRightIcon className="ml-auto" />
    </Link>
  );
}
