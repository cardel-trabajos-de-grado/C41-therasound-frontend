import { getUserSession } from "@/lib/session";
import { Heading } from "@/ui/typography";
import { UserIcon } from "lucide-react";
import { Metadata } from "next";
import { PersonalInfoForm } from "./_components/PersonalInfoForm";

export const metadata: Metadata = {
  title: "Información Personal",
};

export default async function PersonalInfoPage() {
  const { user } = await getUserSession();
  return (
    <div className="space-y-4">
      <Heading size={3}>
        <UserIcon />
        Información Personal
      </Heading>
      <PersonalInfoForm user={user} />
    </div>
  );
}
