import { IDislikeOptions } from "@/models/preferences";
import { useToast } from "@/ui/feedback";
import { usePreferences } from "@/ui/preferences";
import { EmbeddedSongType } from "@/utils/schemas/song";
import { useState } from "react";

export function useDislikeModal(currentSong: EmbeddedSongType, onClose: () => void) {
  const toast = useToast();

  const {
    dislikedSongs,
    dislikedArtists,
    dislikedGenres,
    toggleDislikedSong,
    updateDislikedGenres,
    updateDislikedArtists,
  } = usePreferences();

  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [values, setValues] = useState<IDislikeOptions>({
    artists: false,
    genres: [],
    song: false,
  });

  const isValid = values.artists || values.song || values.genres.length > 0;

  const handleChange = (field: keyof IDislikeOptions, value: boolean | string[]) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGenreChange = (genre: string) => {
    setValues((prev) => {
      const genres = prev.genres.includes(genre)
        ? prev.genres.filter((g) => g !== genre)
        : [...prev.genres, genre];
      return { ...prev, genres };
    });
  };

  const handleDislikedSong = async (): Promise<void> => {
    if (dislikedSongs.some((s) => s.id === currentSong.id)) {
      return;
    }
    await toggleDislikedSong(currentSong.id);
  };

  const handleGenreDislike = async (genres: string[]) => {
    const newGenres = genres.filter((genre) => !dislikedGenres.includes(genre));
    if (newGenres.length === 0) {
      return;
    }
    await updateDislikedGenres([...dislikedGenres, ...newGenres]);
  };

  const handleArtistDislike = async (artist: string) => {
    if (dislikedArtists.includes(artist)) {
      return;
    }
    await updateDislikedArtists([...dislikedArtists, artist]);
  };

  const onSubmit = async () => {
    try {
      const promises: Promise<void>[] = [];

      if (values.song) {
        promises.push(handleDislikedSong());
      }

      if (values.genres.length > 0) {
        promises.push(handleGenreDislike(values.genres));
      }

      if (values.artists) {
        promises.push(handleArtistDislike(currentSong.artist));
      }
      console.log("Processing dislike preferences...", values);

      await Promise.all(promises);
      toast.success(
        "Preferencias actualizadas. Podrás editar tus preferencias en cualquier momento desde tu perfil."
      );
      onClose();
    } catch (error) {
      console.error("Error processing dislike preferences:", error);
      setError("Error al procesar las preferencias. Por favor, inténtalo de nuevo.");
    }
  };

  return {
    showModal,
    values,
    isValid,
    error,
    setShowModal,
    handleChange,
    handleGenreChange,
    onSubmit,
  };
}
