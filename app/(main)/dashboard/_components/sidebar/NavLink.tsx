"use client";
import clsx from "clsx";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  name: string;
  href: string;
  Icon: LucideIcon;
  active?: boolean;
  size?: "sm" | "md" | "lg";
}
export default function NavLink({ name, href, Icon, active, size = "md" }: NavLinkProps) {
  const pathname = usePathname();

  const sizeStyle = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }[size];

  return (
    <Link
      href={href}
      className={clsx(
        "flex w-full flex-col items-center gap-2 rounded-md p-1.5 font-medium text-foreground transition-colors hover:bg-accent-foreground hover:text-primary-foreground",
        sizeStyle,
        {
          "text-primary": href === pathname,
        }
      )}
    >
      <Icon className={clsx("h-auto w-6 shrink-0", { "text-primary": active })} />
      {name}
    </Link>
  );
}
