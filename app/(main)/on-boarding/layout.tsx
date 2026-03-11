export default function OnBoardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 lg:gap-8 lg:py-8">
      {children}
    </div>
  );
}
