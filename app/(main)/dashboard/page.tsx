import { getUserSession } from "@/lib/session";
import { Metadata } from "next";
import DashboardHero from "./_partials/DashboardHero";
import DashboardPlaylists from "./_partials/DashboardPlaylists";
import { DashboardPreferences } from "./_partials/DashboardPreferences";
import DashboardWidgets from "./_partials/DashboardWidgets";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await getUserSession();
  const { user, recentPlaylists } = session;

  return (
    <div className="mx-auto flex max-w-6xl flex-1 flex-col flex-wrap gap-6 lg:gap-8">
      <DashboardHero user={user} />

      <DashboardWidgets session={session} />

      <DashboardPlaylists playlists={recentPlaylists} />

      <DashboardPreferences />
    </div>
  );
}
