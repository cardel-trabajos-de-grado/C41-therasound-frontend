"use client";

import { ContentType } from "@/models/users/entities";
import { Heading } from "@/ui/typography/Heading";
import { ArrowRightIcon } from "lucide-react";
import EmotionBadge from "../emotion/EmotionBadge";
import { useToast } from "../feedback";
import { PreferenceItem, usePreferences } from "../preferences";
import { AnxietyTest } from "./components/AnxietyTest";
import PlayerControls from "./PlayerControls";
import { usePlayer } from "./PlayerProvider";
import PlayerThumbnail from "./PlayerThumbnail";

export function Player() {
  const toast = useToast();
  const {
    currentSong,
    currentPlaylist,
    isReady,
    sessionId,
    showAnxietyTest,
    hideAnxietyTest,
  } = usePlayer();

  const { likes, togglePreference } = usePreferences();

  const title = currentSong ? currentSong.title : "Reproductor de música";

  const handleToggleLike = async (content: ContentType, item: string) => {
    const selected = likes[content]?.includes(item);
    try {
      await togglePreference(content, "likes", item);
      toast.success(`${selected ? "eliminado de" : "agregado a"} tus preferencias`);
    } catch (error) {
      console.error("Error al actualizar la preferencia:", error);
      toast.error("Error al actualizar la preferencia");
    }
  };

  if (!isReady) {
    return <PlayerSkeleton />;
  }

  return (
    <div className="flex h-full flex-col lg:pt-8">
      <header className="space-y-4 text-center max-lg:hidden">
        <span className="block text-center text-sm font-semibold text-muted-foreground uppercase">
          {currentPlaylist?.title || "Reproductor de Música"}
        </span>

        {currentPlaylist && (
          <div className="flex items-center justify-center gap-4">
            <EmotionBadge emotion={currentPlaylist.initialEmotion} />
            {currentPlaylist.initialEmotion !== currentPlaylist.targetEmotion && (
              <>
                <ArrowRightIcon className="text-sm font-medium text-foreground" />
                <EmotionBadge emotion={currentPlaylist.targetEmotion} />
              </>
            )}
          </div>
        )}
      </header>

      <div className="my-auto space-y-4 max-lg:hidden">
        <figure className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center self-center overflow-hidden rounded-xl bg-linear-to-tr from-primary to-accent">
          <PlayerThumbnail currentSong={currentSong} currentPlaylist={currentPlaylist} />
        </figure>

        <Heading level={3} size={4} className="text-center">
          {title}
        </Heading>

        <div className="mx-auto flex max-w-lg flex-wrap justify-center gap-2">
          {currentSong &&
            currentSong.artists.map((artist) => (
              <PreferenceItem
                key={artist.id}
                variant="artists"
                type="likes"
                size="compact"
                item={artist.name}
                selected={likes.artists.includes(artist.name)}
                onConfirm={() => {
                  handleToggleLike("artists", artist.name);
                }}
              />
            ))}
        </div>

        <div className="mx-auto flex max-w-lg flex-wrap justify-center gap-2">
          {currentSong &&
            currentSong.genres.map((genre) => (
              <PreferenceItem
                key={genre}
                variant="genres"
                type="likes"
                size="compact"
                item={genre}
                selected={likes.genres.includes(genre)}
                onConfirm={() => {
                  handleToggleLike("genres", genre);
                }}
              />
            ))}
        </div>
      </div>

      <PlayerControls />
      {sessionId && (
        <AnxietyTest
          showModal={showAnxietyTest}
          sessionId={sessionId}
          onClose={hideAnxietyTest}
        />
      )}
    </div>
  );
}

export function PlayerSkeleton() {
  return (
    <div className="flex h-full flex-col lg:pt-8">
      <header className="space-y-4 text-center max-lg:hidden">
        <div className="mx-auto h-2 max-w-25 animate-pulse rounded-full bg-muted-foreground/10"></div>

        <div className="flex items-center justify-center gap-4">
          <span className="h-2 w-6 animate-pulse rounded-full bg-muted-foreground/10"></span>
          <ArrowRightIcon className="text-sm font-medium text-foreground" />
          <span className="h-2 w-6 animate-pulse rounded-full bg-muted-foreground/10"></span>
        </div>
      </header>

      <div className="my-auto space-y-4 max-lg:hidden">
        <figure className="mx-auto flex aspect-square w-full max-w-xs animate-pulse self-center rounded-xl bg-foreground/10"></figure>

        <div className="mx-auto h-6 w-full max-w-96 animate-pulse rounded-full bg-muted-foreground/10"></div>

        <div className="mx-auto h-4 w-full max-w-72 animate-pulse rounded-full bg-muted-foreground/10"></div>
      </div>

      <div className="flex flex-col gap-2 rounded-b-lg bg-accent/40 p-8">
        <div className="flex items-center gap-4">
          <div className="h-2 w-3 animate-pulse rounded-full bg-foreground/10"></div>

          <div className="h-1 w-full animate-pulse rounded-full bg-foreground/10"></div>

          <div className="h-2 w-3 animate-pulse rounded-full bg-foreground/10"></div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-12 w-12 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
          </div>
          <div className="flex gap-4">
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-foreground/10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
