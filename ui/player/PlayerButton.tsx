import clsx from "clsx";
import { LucideIcon } from "lucide-react";
import { ButtonHTMLAttributes } from "react";

interface PlayerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  Icon: LucideIcon;
  fill?: boolean;
  active?: boolean;
}
export default function PlayerButton({
  Icon,
  active = false,
  fill = false,
  className = "",
  ...props
}: PlayerButtonProps) {
  return (
    <button
      type="button"
      className={clsx(
        "group cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-50",
        className,
        {
          "flex h-12 w-12 items-center justify-center rounded-full bg-foreground hover:bg-primary-foreground":
            fill,
        }
      )}
      {...props}
    >
      <Icon
        className={clsx("transition-colors", {
          "fill-primary-foreground stroke-0 group-hover:fill-foreground": fill,
          "group-hover:stroke-02 group-hover:fill-foreground": !fill,
          "fill-primary stroke-primary": active,
        })}
      />
    </button>
  );
}
