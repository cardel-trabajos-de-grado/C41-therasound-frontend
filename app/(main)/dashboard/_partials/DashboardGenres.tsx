"use client";

import { useToast } from "@/ui/feedback";
import { PreferenceItem, usePreferences } from "@/ui/preferences";
import { Heading } from "@/ui/typography";
import { EditIcon, LibraryIcon } from "lucide-react";
import Link from "next/link";

export function DashboardGenres() {
  const toast = useToast();
  const {
    togglePreference,
    likes: { genres },
  } = usePreferences();

  const handleRemove = async (genre: string) => {
    try {
      await togglePreference("genres", "likes", genre);
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el género favorito");
    }
  };

  return (
    <section className="space-y-4">
      <Heading level={4} className="text-foreground" icon={LibraryIcon}>
        Tus Géneros Favoritos
      </Heading>

      {!genres.length && (
        <p className="text-muted-foreground">
          No tienes géneros favoritos aún. Escucha música y te sugeriremos géneros para
          agregar a tus favoritos.
        </p>
      )}

      {genres.length > 0 && (
        <div className="flex min-h-32 flex-col gap-3">
          {genres.slice(0, 5).map((genre, index) => (
            <PreferenceItem
              key={`dashboard-genre-${index}`}
              item={genre}
              type="likes"
              variant="genres"
              onRemove={() => handleRemove(genre)}
            />
          ))}

          {genres.length > 3 && (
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
