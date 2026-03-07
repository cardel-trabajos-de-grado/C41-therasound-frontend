import { getUserSession } from "@/lib/session";
import { Metadata } from "next";
import { DashboardArtists, DashboardGenres } from "./_partials";
import DashboardHero from "./_partials/DashboardHero";
import DashboardPlaylists from "./_partials/DashboardPlaylists";
import DashboardWidgets from "./_partials/DashboardWidgets";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await getUserSession();
  const { user, recentPlaylists } = session;

  return (
    <div className="flex flex-wrap gap-6 md:gap-8">
      <div className="flex-1 space-y-6 lg:space-y-8">
        <DashboardHero user={user} />

        <DashboardWidgets session={session} />

        <main className="space-y-8 rounded-2xl border border-border bg-secondary/30 p-4 backdrop-blur-2xl md:p-6">
          <DashboardPlaylists playlists={recentPlaylists} />
        </main>
      </div>

      <aside className="max-w-sm space-y-8 rounded-2xl border border-border bg-secondary/30 p-4 backdrop-blur-2xl md:p-6 lg:w-3/10 lg:shrink-0">
        <DashboardGenres />

        <DashboardArtists />
      </aside>
    </div>
  );
}
