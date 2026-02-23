import clsx from "clsx";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface NavLinkProps {
  name: string;
  href: string;
  Icon: LucideIcon;
  size?: "sm" | "md" | "lg";
}
export default function NavLink({ name, href, Icon, size = "md" }: NavLinkProps) {
  const sizeStyle = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }[size];

  return (
    <Link
      href={href}
      className={clsx(
        "flex w-fit items-center rounded-md px-3 py-2 font-medium text-foreground transition-colors hover:bg-accent-foreground hover:text-primary-foreground",
        sizeStyle
      )}
    >
      <Icon className="h-auto w-6 shrink-0" />
      <span className="overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out max-md:ml-2 md:w-0 md:opacity-0 md:group-hover:ml-2 md:group-hover:w-auto md:group-hover:opacity-100">
        {name}
      </span>
    </Link>
  );
}
