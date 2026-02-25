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
import Link from "next/link";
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
    { name: "Playlists", href: "/dashboard/playlists", Icon: ListMusic },
    { name: "Perfil", href: "/profile", Icon: User },
  ];

  return (
    <>
      <div
        className={clsx("fixed inset-0 z-40 bg-background/60 transition-opacity", {
          "-z-1! opacity-0": !isOpen || !isMobile,
        })}
        onClick={() => isMobile && setIsOpen(false)}
      >
        {isMobile && (
          <button type="button" className="absolute top-4 right-4 text-4xl text-white">
            <XIcon />
          </button>
        )}
      </div>

      <aside
        className={clsx(
          "group fixed top-4 left-0 z-50 h-[calc(100dvh-2rem)] transition-transform md:sticky",
          {
            "-translate-x-full": isMobile && !isOpen,
            "ml-4 translate-x-0": isMobile && isOpen,
          }
        )}
      >
        <div className="flex h-full flex-col justify-between rounded-lg bg-secondary/70 px-3 py-4">
          <NavLink name="Therasound" href="/" Icon={AudioWaveformIcon} />

          <nav className="flex flex-col gap-6">
            {routes.map(({ name, href, Icon }) => (
              <NavLink key={name} name={name} href={href} Icon={Icon} />
            ))}
          </nav>

          <NavLink name="Salir" href="/api/auth/logout" Icon={LogOutIcon} />
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-4 z-40 -mx-1 flex w-full items-center justify-between rounded-lg bg-secondary/30 p-3 backdrop-blur-2xl md:hidden">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-foreground"
        >
          <AudioWaveformIcon className="h-auto w-8" />
          Therasound
        </Link>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="z-50 text-2xl leading-none"
        >
          {!isOpen && <MenuIcon />}
          {isOpen && <XIcon />}
        </button>
      </header>
    </>
  );
}
