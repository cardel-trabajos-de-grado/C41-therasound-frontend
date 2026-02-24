import { IUser } from "@/models/responses/auth-response.interface";
import { Action, Heading } from "@/ui/typography";
import { BotIcon, TriangleIcon } from "lucide-react";

interface DashboardHeroProps {
  user: IUser;
}
export default function DashboardHero({ user }: DashboardHeroProps) {
  return (
    <header className="relative flex items-center gap-8 space-y-4 lg:py-12">
      <BotIcon className="mb-0 h-auto w-52 text-foreground max-lg:hidden" />

      <div className="relative w-full rounded-xl bg-secondary p-4 shadow-2xl shadow-primary-foreground/50 md:p-6 lg:w-fit lg:p-8">
        <Heading level={2} className="mb-2 text-foreground">
          <BotIcon className="inline text-xl text-foreground lg:hidden" /> Hola{" "}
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
        <Action href="/dashboard/chat" className="mt-4" as="link">
          Comenzar conversación
        </Action>
        <TriangleIcon className="absolute top-8 left-0 ml-3 hidden -translate-x-full -rotate-90 fill-secondary stroke-secondary text-5xl lg:block" />
      </div>
    </header>
  );
}
