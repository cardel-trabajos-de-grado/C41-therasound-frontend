import { IProfileResponse } from "@/models/auth/responses";
import {
  formatListeningStreak,
  formatTotalListeningTime,
} from "@/utils/formatters/formatDuration";
import { HeadphonesIcon, ListMusicIcon, Music3Icon, ZapIcon } from "lucide-react";
import Widget from "../../../../ui/Widget";

interface IDashboardWidgetsProps {
  session: IProfileResponse;
}
export default function DashboardWidgets({ session }: IDashboardWidgetsProps) {
  const { statistics } = session;
  return (
    <div className="grid w-full grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
      <Widget
        description="Días de racha"
        icon={ZapIcon}
        value={formatListeningStreak(
          statistics.lastListeningDate,
          statistics.streakActivationDate
        )}
        variant="energetic"
      />

      <Widget
        description="Tiempo de escucha"
        icon={HeadphonesIcon}
        value={formatTotalListeningTime(statistics.totalListeningTimeMs)}
        variant="happy"
      />

      <Widget
        description="Canciones escuchadas"
        icon={Music3Icon}
        value={statistics.totalSongsListened}
        variant="sad"
      />

      <Widget
        description="Playlists creadas"
        icon={ListMusicIcon}
        value={statistics.totalPlaylists}
        variant="calm"
      />
    </div>
  );
}
