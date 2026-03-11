import { IChatMessage } from "@/models/chat/message.interface";
import clsx from "clsx";
import { BotIcon, User2Icon } from "lucide-react";
import { ReactNode } from "react";

export default function Message({
  role,
  content,
}: {
  role: "user" | "assistant";
  content: string | ReactNode;
}) {
  return (
    <div
      className={clsx("flex items-start gap-4", {
        "flex-row-reverse": role === "user",
      })}
    >
      <MessageIcon role={role} />
      <div
        className={clsx("max-w-xs rounded-lg px-4 py-3 md:max-w-md lg:max-w-lg", {
          "bg-primary text-primary-foreground": role === "user",
          "bg-secondary text-secondary-foreground": role === "assistant",
        })}
      >
        {content}
      </div>
    </div>
  );
}

function MessageIcon({ role }: { role: IChatMessage["role"] }) {
  const Icon = role === "user" ? User2Icon : BotIcon;
  return <Icon className="mt-3 shrink-0 text-2xl text-foreground" />;
}
