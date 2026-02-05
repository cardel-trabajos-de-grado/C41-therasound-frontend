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
      <Icon className="text-foreground text-2xl mt-3" />
      <div
        className={clsx(
          "max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg",
          {
            "bg-primary text-primary-foreground": role === "user",
            "bg-secondary text-secondary-foreground": role === "assistant",
          },
        )}
      >
        {content}
      </div>
    </div>
  );
}
