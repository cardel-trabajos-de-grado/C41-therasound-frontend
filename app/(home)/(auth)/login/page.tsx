import { Heading } from "@/ui/typography/Heading";
import { UserRoundIcon } from "lucide-react";
import { Metadata } from "next";
import LoginForm from "./_components/LoginForm";

export default function LoginPage() {
  return (
    <section>
      <Heading level={2} className="mb-2" icon={UserRoundIcon}>
        Iniciar Sesión
      </Heading>

      <p className="mt-3 mb-6 text-lg text-foreground/80">
        Inicia sesión y deja que la música se adapte a cómo te sientes.
      </p>

      <LoginForm />
    </section>
  );
}

export const metadata: Metadata = {
  title: "Iniciar Sesión",
  description: "Página de inicio de sesión de TheraSound",
};
