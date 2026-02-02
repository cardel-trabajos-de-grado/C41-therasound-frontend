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
      <header className="w-full py-4 px-6 sticky top-0 z-50 flex items-center bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="relative flex items-center">
          <Image
            src="/svg/Logo.svg"
            alt="TheraSound Logo"
            width={40}
            height={40}
          />
          <Link href={"/"} className="ml-3 text-2xl font-bold text-foreground">
            TheraSound <span className="inset-0 absolute"></span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="ml-auto hidden md:flex items-center gap-6">
          {routes.map((route) => {
            const Icon = route.icon;
            return (
              <Link
                key={route.name}
                href={route.href}
                className="flex items-center gap-2 text-foreground hover:text-accent font-medium transition-colors uppercase text-sm"
              >
                <Icon className="w-4 h-4" />
                {route.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="ml-auto md:hidden text-foreground hover:text-accent transition-colors p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </header>

      {/* Mobile Offcanvas Menu */}
      <div
        className={`
          fixed inset-0 z-40 md:hidden transition-opacity duration-300
          ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={closeMenu}
        />

        {/* Offcanvas Panel */}
        <nav
          className={`
            absolute top-0 right-0 h-full w-64 bg-secondary border-l border-border
            shadow-2xl transform transition-transform duration-300 ease-out
            ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-foreground">Menú</h2>
              <button
                onClick={closeMenu}
                className="text-foreground hover:text-accent transition-colors p-2"
                aria-label="Cerrar menú"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {routes.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.name}
                  href={route.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 px-4 py-3 text-foreground hover:text-accent hover:bg-muted rounded-lg font-medium transition-all uppercase"
                >
                  <Icon className="w-5 h-5" />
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
