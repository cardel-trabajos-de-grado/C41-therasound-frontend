import { IGenre } from "@/models/genres/genre.interface";
import { IUserPreferences } from "@/models/users/entities";
import { useToast } from "@/ui/feedback/ToastProvider";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function useGenreSelectionList(preferences: IUserPreferences) {
  const router = useRouter();
  const toast = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [genres, setGenres] = useState<IGenre[]>([]);
  const [page, setPage] = useState(1);
  const [genresPerPage, setGenresPerPage] = useState(12);
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    preferences.likes.genres
  );
  const [isUpdating, setIsUpdating] = useState(false);

  const filteredGenres = useMemo(() => {
    return genres.filter((genre) =>
      genre.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [genres, searchTerm]);

  const sortedGenres = useMemo(() => {
    const sorted = [...filteredGenres].sort((a, b) => {
      // Sort by selection first, then by songs count, then alphabetically
      if (selectedGenres.includes(a.name) && !selectedGenres.includes(b.name)) return -1;
      if (!selectedGenres.includes(a.name) && selectedGenres.includes(b.name)) return 1;

      if (a.songsCount > b.songsCount) return -1;
      if (a.songsCount < b.songsCount) return 1;

      return a.name.localeCompare(b.name);
    });
    return sorted;
  }, [filteredGenres, selectedGenres]);

  const handleGenreChange = async (genreName: string) => {
    const isSelected = selectedGenres.includes(genreName);
    const currentGenres = [...selectedGenres];
    let updatedGenres: string[];

    if (isSelected) {
      updatedGenres = selectedGenres.filter((g) => g !== genreName);
    } else {
      updatedGenres = [...selectedGenres, genreName];
    }

    // Actualizar el estado local inmediatamente para feedback instantáneo
    setSelectedGenres(updatedGenres);

    try {
      setIsUpdating(true);
      const response = await fetch(
        "/api/preferences/likes/genres/" + encodeURIComponent(genreName),
        {
          method: "PATCH",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update preferences");
      }

      toast.success("Preferencias de géneros actualizadas", 2000);
      router.refresh();
    } catch (error) {
      setSelectedGenres(currentGenres);
      toast.error("Error al actualizar tus preferencias. Intenta de nuevo.");
      console.error("Error updating liked genres:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await axios.get("/api/genres");
        setGenres(response.data);
      } catch (error) {
        console.error("Error fetching genres:", error);
        setGenres([]);
      }
    }

    function handleResize() {
      const width = window.innerWidth;
      if (width < 640) {
        setGenresPerPage(5);
      } else if (width < 1024) {
        setGenresPerPage(8);
      } else {
        setGenresPerPage(12);
      }
    }

    window.addEventListener("resize", handleResize);
    handleResize(); // Set initial value

    fetchGenres();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  const genresCount = genres.length;

  return {
    searchTerm,
    genresPerPage,
    filteredGenres,
    sortedGenres,
    page,
    genresCount,
    selectedGenres,
    isUpdating,
    setPage,
    setSearchTerm,
    handleGenreChange,
  };
}
