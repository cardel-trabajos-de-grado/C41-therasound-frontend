import BackgroundShapes from "@/ui/BackgroundShapes";
import Sidebar from "./dashboard/_components/sidebar/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex p-4 max-md:flex-wrap md:gap-6 lg:gap-8">
      <BackgroundShapes />

      <Sidebar />

      <div className="flex w-full flex-col md:min-h-[calc(100dvh-2rem)]">{children}</div>
    </div>
  );
}
