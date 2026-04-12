"use client";

import { PlaylistSong } from "@/models/playlists";
import { ContentType, PreferenceType } from "@/models/users/entities";
import { usePreferences } from "@/ui/preferences";
import PreferenceList from "@/ui/preferences/PreferenceList";
import { ReturnButton } from "@/ui/ReturnButton";
import { Heading } from "@/ui/typography";
import {
  BanIcon,
  Disc3Icon,
  HeartIcon,
  LibraryIcon,
  MicVocalIcon,
  MusicIcon,
} from "lucide-react";
import { useState } from "react";
import { ContentTabs } from "./ContentTabs";
import { ContentSection } from "./types";

export function ContentPreferences() {
  const { likes, dislikes, togglePreference } = usePreferences();
  const [currentSection, setCurrentSection] = useState<ContentType>("genres");

  const contentSections: ContentSection[] = [
    { key: "genres", label: "Géneros", icon: Disc3Icon },
    { key: "artists", label: "Artistas", icon: MicVocalIcon },
    { key: "songs", label: "Canciones", icon: MusicIcon },
  ] as const;

  const currentLiked = likes[currentSection];

  const currentDisliked = dislikes[currentSection];

  const handleRemovePreference = async (
    item: string | PlaylistSong,
    type: PreferenceType,
    content: ContentType
  ) => {
    togglePreference(content, type, typeof item === "string" ? item : item.id);
  };

  return (
    <>
      <div className="space-y-4">
        <Heading size={3} icon={LibraryIcon}>
          Preferencias de Contenido
          <ReturnButton label="Regresar al Perfil" />
        </Heading>

        <ContentTabs
          sections={contentSections}
          currentSection={currentSection}
          onSectionChange={(s) => setCurrentSection(s)}
        />

        <p className="text-lg text-muted-foreground">
          Agrega o elimina <strong className="text-primary">géneros</strong>,{" "}
          <strong className="text-primary">artistas</strong> y{" "}
          <strong className="text-primary">canciones</strong> que te gustan o no te
          gustan. Las preferencias que marques aquí se tendrán en cuenta para personalizar
          tu experiencia en la plataforma.
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <Heading level={2} size={5}>
          <HeartIcon /> Me Gusta
        </Heading>

        <PreferenceList
          items={currentLiked}
          variant={currentSection}
          type="likes"
          size="default"
          onRemove={handleRemovePreference}
        />
      </div>

      <div className="space-y-4">
        <Heading level={2} size={5}>
          <BanIcon /> No me Gusta
        </Heading>

        <PreferenceList
          items={currentDisliked}
          variant={currentSection}
          type="dislikes"
          onRemove={handleRemovePreference}
          size="default"
        />
      </div>
    </>
  );
}
