import { cn } from "@/utils/cn";

export function WideLayout({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 lg:gap-8",
        className
      )}
    >
      {children}
    </div>
  );
}
