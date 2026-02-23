import { HeadphonesIcon, ListMusicIcon, Music3Icon } from "lucide-react";
import DashboardWidget from "../_components/DashboardWidget";

export default function DashboardWidgets() {
  return (
    <div className="grid w-full grid-cols-3 gap-8">
      <DashboardWidget
        description="Playlists creadas"
        icon={ListMusicIcon}
        value={12}
        variant="happy"
      />

      <DashboardWidget
        description="Canciones escuchadas"
        icon={Music3Icon}
        value={12}
        variant="sad"
      />

      <DashboardWidget
        description="Tiempo de escucha"
        icon={HeadphonesIcon}
        value={"8h"}
        variant="calm"
      />
    </div>
  );
}
