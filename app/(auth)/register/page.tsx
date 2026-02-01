import { Heading } from "@/ui/typography/Heading";
import RegisterForm from "./_components/RegisterForm";

export default function RegisterPage() {
  return (
    <section>
      <Heading variant={2} className="mb-2">
        Registrarse
      </Heading>
      <p className="mt-2 mb-6 text-foreground/80 text-lg">
        Inicia sesión y deja que la música se adapte a cómo te sientes.
      </p>
      <RegisterForm />
    </section>
  );
}
