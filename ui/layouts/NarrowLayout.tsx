export default function NarrowLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 lg:gap-8 lg:py-8">
      {children}
    </div>
  );
}
