import { Heading } from "@/ui/typography/Heading";
import { Metadata } from "next";
import RegisterForm from "./_components/RegisterForm";

export default function RegisterPage() {
  return (
    <section>
      <Heading level={2} className="mb-2">
        Registrarse
      </Heading>
      <p className="mt-2 mb-6 text-lg text-foreground/80">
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
