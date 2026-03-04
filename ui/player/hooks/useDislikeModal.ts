import { PlaylistSong } from "@/models/playlists";
import { IDislikeOptions } from "@/models/preferences";
import { useToast } from "@/ui/feedback";
import { usePreferences } from "@/ui/preferences";
import { useState } from "react";

export function useDislikeModal(currentSong: PlaylistSong, onClose: () => void) {
  const toast = useToast();

  const { dislikes, togglePreference } = usePreferences();

  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [values, setValues] = useState<IDislikeOptions>({
    artists: [],
    genres: [],
    song: false,
  });

  const isValid = values.artists.length > 0 || values.song || values.genres.length > 0;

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

  const handleArtistChange = (artist: string) => {
    setValues((prev) => {
      const artists = prev.artists.includes(artist)
        ? prev.artists.filter((a) => a !== artist)
        : [...prev.artists, artist];
      return { ...prev, artists };
    });
  };

  const handleDislikedSong = async (): Promise<void> => {
    if (dislikes.songs.some((s) => s.id === currentSong.id)) {
      return;
    }

    await togglePreference("songs", "dislikes", currentSong.id);
  };

  const handleGenreDislike = async (genres: string[]) => {
    const newGenres = genres.filter((genre) => !dislikes.genres.includes(genre));
    if (newGenres.length === 0) {
      return;
    }

    await Promise.all(
      newGenres.map((genre) => togglePreference("genres", "dislikes", genre))
    );
  };

  const handleArtistDislike = async (artists: string[]) => {
    const newArtists = artists.filter((artist) => !dislikes.artists.includes(artist));

    if (newArtists.length === 0) return;

    await Promise.all(
      newArtists.map((artist) => togglePreference("artists", "dislikes", artist))
    );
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
        promises.push(handleArtistDislike(currentSong.artists.map((a) => a.name)));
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
    handleArtistChange,
    onSubmit,
  };
}
