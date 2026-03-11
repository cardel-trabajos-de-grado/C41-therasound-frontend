import { getUserSession } from "@/lib/session";
import { ReturnButton } from "@/ui/ReturnButton";
import { Heading } from "@/ui/typography";
import { LockIcon, UserIcon } from "lucide-react";
import { Metadata } from "next";
import { ChangePasswordForm } from "./_components/ChangePasswordForm";
import { PersonalInfoForm } from "./_components/PersonalInfoForm";

export const metadata: Metadata = {
  title: "Información Personal",
};

export default async function PersonalInfoPage() {
  const { user } = await getUserSession();
  return (
    <>
      <div className="mb-5 space-y-4">
        <Heading size={3} level={2} icon={UserIcon}>
          Información Personal
          <ReturnButton label="Regresar al Perfil" />
        </Heading>
        <PersonalInfoForm user={user} />
      </div>

      <div className="mt-5 space-y-4">
        <Heading size={3} level={2} id="change-password" icon={LockIcon}>
          Cambiar Contraseña
        </Heading>

        <ChangePasswordForm />
      </div>
    </>
  );
}
