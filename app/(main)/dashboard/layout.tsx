export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container flex h-screen w-full max-w-7xl flex-col py-4">
      {children}
    </div>
  );
}
