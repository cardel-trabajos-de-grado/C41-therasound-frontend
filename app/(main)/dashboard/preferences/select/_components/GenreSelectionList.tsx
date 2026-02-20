"use client";
import { IUserPreferences } from "@/models/responses/auth-response.interface";
import { Action } from "@/ui/typography/Action";
import useGenreSelectionList from "../_hooks/useGenreeSelectionList";
import GenreSelectionInput from "./GenreSelectionInput";

export interface IGenreSelectionListProps {
  userPreferences: IUserPreferences;
}
export default function GenreSelectionList({
  userPreferences,
}: IGenreSelectionListProps) {
  const {
    genresPerPage,
    sortedGenres,
    page,
    genresCount,
    setPage,
    handleGenreChange,
    selectedGenres,
    isUpdating,
  } = useGenreSelectionList(userPreferences);

  return (
    <>
      {sortedGenres && sortedGenres.length > 0 && (
        <div className="flex flex-col items-center gap-6 lg:gap-8">
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {sortedGenres.map((genre, index) => (
              <GenreSelectionInput
                key={genre.id}
                genre={genre}
                selected={selectedGenres.includes(genre.name)}
                className={index >= genresPerPage * page ? "hidden" : ""}
                onChange={handleGenreChange}
                disabled={isUpdating}
              />
            ))}
          </div>
          {genresCount > genresPerPage * page && (
            <Action onClick={() => setPage(page + 1)}>Ver Más</Action>
          )}
        </div>
      )}
      {(!sortedGenres || genresCount === 0) && (
        <p>No hay géneros disponibles. Intenta de nuevo más tarde.</p>
      )}
    </>
  );
}
