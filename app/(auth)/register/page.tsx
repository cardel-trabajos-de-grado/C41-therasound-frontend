import { Heading } from "@/ui/typography/Heading";
import RegisterForm from "./_components/RegisterForm";

export default function RegisterPage() {
  return (
    <section>
      <Heading variant={2} className="mb-2">
        Registrarse
      </Heading>
      <p className="mt-2 mb-6 text-foreground/80 text-lg">
        Accede para recibir recomendaciones musicales personalizadas según tu
        estado emocional.
      </p>
      <RegisterForm />
    </section>
  );
}
