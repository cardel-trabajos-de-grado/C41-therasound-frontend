import { Heading } from "@/ui/typography/Heading";
import { Metadata } from "next";
import LoginForm from "./_components/LoginForm";

export default function LoginPage() {
  return (
    <section>
      <Heading level={2} className="mb-2">
        Iniciar Sesión
      </Heading>
      <p className="mt-2 mb-6 text-lg text-foreground/80">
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
