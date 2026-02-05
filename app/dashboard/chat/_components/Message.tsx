import clsx from "clsx";
import { BotIcon, User2Icon } from "lucide-react";

export default function Message({
  role,
  content,
}: {
  role: "user" | "assistant";
  content: string;
}) {
  const Icon = role === "user" ? User2Icon : BotIcon;
  return (
    <div
      className={clsx("flex items-start gap-4", {
        "flex-row-reverse": role === "user",
      })}
    >
      <Icon className="mt-3 text-2xl text-foreground" />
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
