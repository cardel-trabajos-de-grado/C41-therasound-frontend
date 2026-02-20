import BackgroundShapes from "@/ui/BackgroundShapes";
import Sidebar from "./dashboard/_components/sidebar/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-6 px-4">
      <BackgroundShapes />

      <Sidebar />

      <div className="w-full">{children}</div>
    </div>
  );
}
