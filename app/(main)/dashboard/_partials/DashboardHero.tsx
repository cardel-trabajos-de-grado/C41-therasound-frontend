import { IUser } from "@/models/users/entities";
import { RobotMascot } from "@/ui/icons/RobotMascot";
import { Action, Heading } from "@/ui/typography";
import { BotIcon } from "lucide-react";

interface DashboardHeroProps {
  user: IUser;
}
export default function DashboardHero({ user }: DashboardHeroProps) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-sm lg:p-8">
      <div className="flex flex-col items-center gap-6 md:flex-row">
        <div className="h-36 w-32 shrink-0 md:h-44 md:w-40">
          <div className="relative h-full w-full">
            <RobotMascot />
          </div>
        </div>

        <div className="space-y-3 text-center md:text-left">
          <Heading level={2} className="mb-2 block text-foreground">
            <BotIcon className="inline text-xl text-foreground lg:hidden!" /> Hola{" "}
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
        </div>
      </div>
    </header>
  );
}
