// app/dashboard/page.tsx

import { getSession } from "@/lib/auth";
import { Heading } from "@/ui/typography/Heading";
import { cookies } from "next/headers";
import DashboardCard from "./_components/DashboardCard";
import { ListMusic, MessageCircle } from "lucide-react";

export default async function DashboardPage() {
  const { user } = await getSession();

  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <Heading level={2} className="text-foreground">
          Hola{" "}
          <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent capitalize">
            {user.name.split(" ")[0]}
          </span>
          ,<br />
          ¿Cómo te sientes hoy?
        </Heading>
        <p className="text-lg">
          Cuéntanos cómo te sientes y te ayudaremos a encontrar la música perfecta para
          ti.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <DashboardCard
          heading="Nueva conversación"
          description="Habla con nuestro asistente emocional y descubre música que se adapta a ti"
          href="/dashboard/chat"
          buttonText="Comenzar chat"
          icon={MessageCircle}
        />
        <DashboardCard
          heading="Mis Playlists"
          description="Explora y gestiona tus playlists personalizadas generadas por IA"
          href="/dashboard/playlists"
          buttonText="Ver playlists"
          icon={ListMusic}
        />
      </div>
    </div>
  );
}
