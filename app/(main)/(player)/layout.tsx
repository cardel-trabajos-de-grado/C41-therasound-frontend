import { getSpotifySession } from "@/lib/session";
import { Player } from "@/ui/player/Player";
import PlayerProvider from "@/ui/player/PlayerProvider";
import { redirect } from "next/navigation";

export default async function PlayerLayout({ children }: { children: React.ReactNode }) {
  const spotifySession = await getSpotifySession();

  if (!spotifySession) {
    redirect("/api/spotify/auth");
    return null;
  }

  return (
    <PlayerProvider spotifySession={spotifySession}>
      <div className="relative flex w-full max-lg:flex-col-reverse lg:gap-8">
        <div className="sticky bottom-0 z-10 w-full shrink-0 rounded-4xl border border-border bg-secondary/30 backdrop-blur-2xl md:min-w-sm lg:sticky lg:top-4 lg:h-[calc(100dvh-2rem)] lg:w-2/5">
          <Player />
        </div>

        <main className="w-full">{children}</main>
      </div>
    </PlayerProvider>
  );
}
