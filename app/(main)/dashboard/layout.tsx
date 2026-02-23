export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="container flex h-screen w-full py-4">{children}</div>;
}
