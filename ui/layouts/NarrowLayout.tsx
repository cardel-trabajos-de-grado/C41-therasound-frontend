import { cn } from "@/utils/cn";

export default function NarrowLayout({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 lg:gap-8 lg:py-8",
        className
      )}
    >
      {children}
    </div>
  );
}
