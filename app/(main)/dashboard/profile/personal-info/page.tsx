import { getUserSession } from "@/lib/session";
import { Heading } from "@/ui/typography";
import { LockIcon, UserIcon } from "lucide-react";
import { Metadata } from "next";
import { ReturnProfile } from "../_components/ReturnProfile";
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
        <Heading size={3} level={2}>
          <UserIcon />
          Información Personal
          <ReturnProfile />
        </Heading>
        <PersonalInfoForm user={user} />
      </div>

      <div className="mt-5 space-y-4">
        <Heading size={3} level={2} id="change-password">
          <LockIcon />
          Cambiar Contraseña
        </Heading>

        <ChangePasswordForm />
      </div>
    </>
  );
}
