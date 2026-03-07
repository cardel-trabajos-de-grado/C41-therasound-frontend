"use client";

import { useToast } from "@/ui/feedback";
import { PreferenceItem, usePreferences } from "@/ui/preferences";
import { Heading } from "@/ui/typography";
import { EditIcon, UserStarIcon } from "lucide-react";
import Link from "next/link";

export function DashboardArtists() {
  const toast = useToast();
  const {
    likes: { artists },
    togglePreference,
  } = usePreferences();

  const handleRemove = async (artist: string) => {
    try {
      await togglePreference("artists", "likes", artist);
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el artista favorito");
    }
  };

  return (
    <section className="space-y-4">
      <Heading level={4} className="text-foreground" icon={UserStarIcon}>
        Tus Artistas Favoritos
      </Heading>

      {!artists.length && (
        <p className="text-muted-foreground">
          No tienes artistas favoritos aún. Escucha música y te sugeriremos artistas para
          agregar a tus favoritos.
        </p>
      )}

      {artists.length > 0 && (
        <div className="flex min-h-32 flex-col gap-3">
          {artists.slice(0, 5).map((artist, index) => (
            <PreferenceItem
              key={`dashboard-artist-${index}`}
              item={artist}
              type="likes"
              variant="artists"
              onRemove={() => handleRemove(artist)}
            />
          ))}

          {artists.length > 3 && (
            <Link
              href="/dashboard/profile/content-preferences"
              className="ml-auto flex w-fit items-center gap-1 text-sm text-primary hover:underline"
            >
              <EditIcon />
              Ver todos
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
