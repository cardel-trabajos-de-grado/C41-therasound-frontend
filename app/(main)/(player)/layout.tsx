import Player from "@/ui/player/Player";
import PlayerProvider from "@/ui/player/PlayerProvider";

export default function PlayerLayout({ children }: { children: React.ReactNode }) {
  return (
    <PlayerProvider>
      <div className="mt-4 flex w-full gap-8">
        <div className="sticky top-4 h-[calc(100dvh-2rem)] w-full shrink-0 rounded bg-secondary md:w-2/5 md:min-w-sm">
          <Player />
        </div>
        <main className="w-full">{children}</main>
      </div>
    </PlayerProvider>
  );
}
