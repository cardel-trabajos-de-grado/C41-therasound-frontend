import { Heading } from "@/ui/typography/Heading";
import { UserRoundPlusIcon } from "lucide-react";
import { Metadata } from "next";
import RegisterForm from "./_components/RegisterForm";

export default function RegisterPage() {
  return (
    <section>
      <Heading level={2} className="mb-2" icon={UserRoundPlusIcon}>
        Registrarse
      </Heading>
      <p className="mt-3 mb-6 text-lg text-foreground/80">
        Accede para recibir recomendaciones musicales personalizadas según tu estado
        emocional.
      </p>
      <RegisterForm />
    </section>
  );
}

export const metadata: Metadata = {
  title: "Registrarse",
  description: "Página de registro de TheraSound",
};
