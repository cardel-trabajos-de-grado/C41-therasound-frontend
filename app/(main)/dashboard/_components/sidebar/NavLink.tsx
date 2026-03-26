"use client";
import clsx from "clsx";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface NavLinkProps {
  name: string;
  href: string;
  Icon: LucideIcon;
  active?: boolean;
  size?: "sm" | "md" | "lg";
  asButton?: boolean;
  onClick?: () => void;
}
export default function NavLink({
  name,
  href,
  Icon,
  active,
  size = "md",
  asButton = false,
  onClick,
}: NavLinkProps) {
  const pathname = usePathname();
  const router = useRouter();

  const sizeStyle = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }[size];

  const className = clsx(
    "flex w-full flex-col items-center gap-2 rounded-md p-1.5 font-medium text-foreground transition-colors hover:bg-accent-foreground hover:text-primary-foreground",
    sizeStyle,
    {
      "text-primary": href === pathname || active,
    }
  );

  const handleClick = () => {
    onClick?.();

    if (href) {
      router.push(href);
    }
  };

  if (asButton) {
    return (
      <button type="button" onClick={handleClick} className={className}>
        <Icon className={clsx("h-auto w-6 shrink-0", { "text-primary": active })} />
        {name}
      </button>
    );
  }

  return (
    <Link href={href} className={className}>
      <Icon className={clsx("h-auto w-6 shrink-0", { "text-primary": active })} />
      {name}
    </Link>
  );
}
