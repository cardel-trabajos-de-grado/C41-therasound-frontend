import { getUserSession } from "@/lib/session";
import Footer from "@/ui/Footer";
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
        <Sidebar />

        <div className="relative z-10 flex w-full flex-col gap-8">
          <div className="flex h-full min-h-[calc(100dvh-6rem)] flex-col md:min-h-[calc(100dvh-2rem)]">
            {children}
          </div>
          <Footer />
        </div>
      </div>
    </UserPreferencesProvider>
  );
}
