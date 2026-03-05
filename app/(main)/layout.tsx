import { getUserSession } from "@/lib/session";
import BackgroundShapes from "@/ui/BackgroundShapes";
import UserPreferencesProvider from "@/ui/preferences/UserPreferencesProvider";
import Image from "next/image";
import Sidebar from "./dashboard/_components/sidebar/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { preferences } = await getUserSession();
  return (
    <UserPreferencesProvider preferences={preferences}>
      <div className="flex gap-4 p-4 max-md:flex-wrap md:gap-6 lg:gap-8">
        <BackgroundShapes />

        <Sidebar />

        <div className="relative z-10 flex w-full flex-col md:min-h-[calc(100dvh-2rem)]">
          {children}
        </div>

        <Image
          src="/svg/layered-waves-haikei.svg"
          alt="Decorative layered waves"
          width={1920}
          height={150}
          className="pointer-events-none absolute bottom-0 left-0 z-0 opacity-20 select-none"
        />
      </div>
    </UserPreferencesProvider>
  );
}
