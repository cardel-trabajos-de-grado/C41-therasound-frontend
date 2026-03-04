import { getUserSession } from "@/lib/session";
import BackgroundShapes from "@/ui/BackgroundShapes";
import UserPreferencesProvider from "@/ui/preferences/UserPreferencesProvider";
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

        <div className="flex w-full flex-col md:min-h-[calc(100dvh-2rem)]">
          {children}
        </div>
      </div>
    </UserPreferencesProvider>
  );
}
