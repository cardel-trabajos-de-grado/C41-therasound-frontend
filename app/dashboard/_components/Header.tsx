"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutDashboard, Bot, ListMusic, User, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const routes = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "TheraBot", href: "/dashboard/chat", icon: Bot },
    { name: "Playlists", href: "/dashboard/playlists", icon: ListMusic },
    { name: "Perfil", href: "/profile", icon: User },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 flex w-full items-center border-b border-border bg-background/95 px-6 py-4 backdrop-blur-sm">
        <div className="relative flex items-center">
          <Image src="/svg/Logo.svg" alt="TheraSound Logo" width={40} height={40} />
          <Link href={"/"} className="ml-3 text-2xl font-bold text-foreground">
            TheraSound <span className="absolute inset-0"></span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="ml-auto hidden items-center gap-6 md:flex">
          {routes.map((route) => {
            const Icon = route.icon;
            return (
              <Link
                key={route.name}
                href={route.href}
                className="flex items-center gap-2 text-sm font-medium text-foreground uppercase transition-colors hover:text-accent"
              >
                <Icon className="h-4 w-4" />
                {route.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="ml-auto p-2 text-foreground transition-colors hover:text-accent md:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Offcanvas Menu */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 md:hidden ${isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"} `}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={closeMenu}
        />

        {/* Offcanvas Panel */}
        <nav
          className={`absolute top-0 right-0 h-full w-64 transform border-l border-border bg-secondary shadow-2xl transition-transform duration-300 ease-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"} `}
        >
          <div className="space-y-4 p-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Menú</h2>
              <button
                onClick={closeMenu}
                className="p-2 text-foreground transition-colors hover:text-accent"
                aria-label="Cerrar menú"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {routes.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.name}
                  href={route.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 font-medium text-foreground uppercase transition-all hover:bg-muted hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                  {route.name}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
