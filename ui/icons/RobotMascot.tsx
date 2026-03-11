import { cn } from "@/utils/cn";

export function RobotMascot({ className = "" }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />

      <svg
        viewBox="0 0 120 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full"
      >
        {/* Antenna */}
        <circle cx="60" cy="12" r="6" fill="#6366f1" />
        <rect x="57" y="12" width="6" height="18" fill="#4b5563" />

        {/* Head */}
        <rect
          x="20"
          y="30"
          width="80"
          height="70"
          rx="16"
          fill="#374151"
          stroke="#4b5563"
          strokeWidth="3"
        />

        {/* Screen face */}
        <rect x="30" y="42" width="60" height="46" rx="8" fill="#1f2937" />

        {/* Eyes */}
        <rect x="40" y="54" width="12" height="12" rx="2" fill="#a855f7" />
        <rect x="68" y="54" width="12" height="12" rx="2" fill="#a855f7" />

        {/* Mouth */}
        <rect x="48" y="74" width="24" height="6" rx="3" fill="#6366f1" />

        {/* Ears/side panels */}
        <rect x="8" y="50" width="12" height="30" rx="4" fill="#4b5563" />
        <rect x="100" y="50" width="12" height="30" rx="4" fill="#4b5563" />

        {/* Body hint */}
        <rect
          x="35"
          y="100"
          width="50"
          height="30"
          rx="8"
          fill="#374151"
          stroke="#4b5563"
          strokeWidth="2"
        />
        <circle cx="50" cy="115" r="4" fill="#a855f7" />
        <circle cx="70" cy="115" r="4" fill="#7c3aed" />
      </svg>
    </div>
  );
}
