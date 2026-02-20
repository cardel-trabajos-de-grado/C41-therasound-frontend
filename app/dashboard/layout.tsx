import BackgroundShapes from "@/ui/BackgroundShapes";
import Sidebar from "./_components/sidebar/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <BackgroundShapes />

      <Sidebar />

      <div className="container flex h-screen w-full max-w-7xl flex-col py-4">
        {children}
      </div>
    </div>
  );
}
