import { Action } from "@/ui/typography";
import { ArrowLeftFromLineIcon } from "lucide-react";

export function ReturnProfile() {
  return (
    <Action
      as="link"
      href="/dashboard/profile"
      variant="ghost"
      className="ml-auto text-sm font-normal"
    >
      <ArrowLeftFromLineIcon strokeWidth={2.5} className="mr-2" />
      Volver al Perfil
    </Action>
  );
}
