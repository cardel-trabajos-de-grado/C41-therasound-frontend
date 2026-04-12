"use client";

import { ChevronRightIcon, LogOutIcon } from "lucide-react";

export function LogOut() {
  return (
    <button
      onClick={() => (window.location.href = "/api/auth/logout")}
      className="flex w-full items-center gap-4 border-b border-border px-6 py-3 text-left text-foreground transition-colors last:border-0 hover:bg-secondary"
    >
      <span className="flex w-10 justify-center">
        <LogOutIcon className="h-5 w-5 text-muted-foreground" />
      </span>
      Cerrar Sesión
      <ChevronRightIcon className="ml-auto" />
    </button>
  );
}
