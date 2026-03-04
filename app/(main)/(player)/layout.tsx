import { Player } from "@/ui/player/Player";
import PlayerProvider from "@/ui/player/PlayerProvider";

export default function PlayerLayout({ children }: { children: React.ReactNode }) {
  return (
    <PlayerProvider>
      <div className="relative flex w-full max-lg:flex-col-reverse lg:gap-8">
        <div className="sticky bottom-0 z-10 w-full shrink-0 rounded bg-secondary md:min-w-sm lg:sticky lg:top-4 lg:h-[calc(100dvh-2rem)] lg:w-2/5">
          <Player />
        </div>

        <main className="w-full">{children}</main>
      </div>
    </PlayerProvider>
  );
}
