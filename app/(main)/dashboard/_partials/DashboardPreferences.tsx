"use client";

import { ISong } from "@/models/songs/song.interface";
import { ContentType, PreferenceType } from "@/models/users/entities";
import { usePreferences } from "@/ui/preferences";
import PreferenceList from "@/ui/preferences/PreferenceList";
import { DiscIcon, Users2Icon } from "lucide-react";
import { DashboardSection } from "../_components";

export function DashboardPreferences() {
  const {
    likes: { genres, artists },
    togglePreference,
  } = usePreferences();

  const handleRemovePreference = async (
    item: string | ISong,
    type: PreferenceType,
    content: ContentType
  ) => {
    togglePreference(content, type, typeof item === "string" ? item : item.id);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      <DashboardSection title="Géneros favoritos" icon={DiscIcon}>
        {genres.length === 0 && (
          <p className="text-center text-muted-foreground">
            Aún no has indicado tus géneros favoritos.
          </p>
        )}

        {genres.length > 0 && (
          <PreferenceList
            items={genres}
            type="likes"
            variant="genres"
            size="compact"
            onRemove={handleRemovePreference}
          />
        )}
      </DashboardSection>

      <DashboardSection title="Artistas favoritos" icon={Users2Icon}>
        {artists.length === 0 && (
          <p className="text-center text-muted-foreground">
            Aún no has indicado tus artistas favoritos.
          </p>
        )}

        {artists.length > 0 && (
          <PreferenceList
            items={artists}
            type="likes"
            variant="artists"
            size="compact"
            onRemove={handleRemovePreference}
          />
        )}
      </DashboardSection>
    </div>
  );
}
