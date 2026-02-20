"use client";

import { clsx } from "clsx";
import {
  AudioWaveformIcon,
  Bot,
  LayoutDashboard,
  ListMusic,
  LogOutIcon,
  MenuIcon,
  User,
  XIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import NavLink from "./NavLink";

export default function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      const isMobileView = window.innerWidth < 768;
      if (isMobileView) {
        setIsOpen(false);
      }
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);

    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const routes = [
    { name: "Dashboard", href: "/dashboard", Icon: LayoutDashboard },
    { name: "TheraBot", href: "/dashboard/chat", Icon: Bot },
    { name: "Mis Playlists", href: "/dashboard/playlists", Icon: ListMusic },
    { name: "Perfil", href: "/profile", Icon: User },
  ];

  return (
    <>
      <aside
        className={clsx(
          "group sticky top-0 z-50 h-fit min-w-22 py-4 transition-all duration-300 ease-in-out max-md:fixed max-md:top-0 max-md:left-0",
          {
            "-translate-x-full": isMobile && !isOpen,
            "translate-x-0": isMobile && isOpen,
          }
        )}
      >
        <div className="z-50 flex h-[calc(100dvh-2rem)] flex-col justify-between rounded-lg bg-secondary p-4 group-hover:absolute">
          <NavLink name="TheraSound" href="/" Icon={AudioWaveformIcon} size="lg" />

          <nav className="flex flex-col gap-6">
            {routes.map(({ name, href, Icon }) => (
              <NavLink key={name} name={name} href={href} Icon={Icon} />
            ))}
          </nav>

          <NavLink name="Cerrar Sesión" href="/api/auth/logout" Icon={LogOutIcon} />
        </div>
      </aside>

      {/* Mobile header */}
      <header className="flex items-center justify-between p-2 md:hidden">
        <button type="button" onClick={() => setIsOpen(!isOpen)} className="text-4xl">
          <MenuIcon />
        </button>
        <NavLink name="TheraSound" href="/" Icon={AudioWaveformIcon} size="lg" />
      </header>

      {/* Overlay for mobile view & close button */}
      <div
        className={clsx("fixed inset-0 z-40 bg-background/40 transition-opacity", {
          "pointer-events-none opacity-0": !isOpen,
          "pointer-events-auto opacity-100": isOpen,
        })}
        onClick={() => setIsOpen(false)}
      >
        <button type="button" className="absolute top-4 right-4 text-4xl text-white">
          <XIcon />
        </button>
      </div>
    </>
  );
}
