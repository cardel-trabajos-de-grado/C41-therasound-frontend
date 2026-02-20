import Header from "./_components/Header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative container flex min-h-screen max-w-4xl flex-col space-y-6">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <Header />
      {children}
    </div>
  );
}
