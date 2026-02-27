"use client";

import { IUserPreferences } from "@/models/users/entities";
import { Input } from "@/ui/forms/Input";
import { Action } from "@/ui/typography/Action";
import { ArrowRightIcon } from "lucide-react";
import useGenreSelectionList from "../_hooks/useGenreeSelectionList";
import GenreSelectionInput from "./GenreSelectionInput";

export interface IGenreSelectionListProps {
  userPreferences: IUserPreferences;
}
export default function GenreSelectionList({
  userPreferences,
}: IGenreSelectionListProps) {
  const {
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
  } = useGenreSelectionList(userPreferences);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-4">
        <div className="max-w-xl flex-1 md:w-auto">
          <Input
            placeholder="Pop, Latino, Rock ..."
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {searchTerm.trim() !== "" && (
          <Action className="shrink-0" onClick={() => setSearchTerm("")}>
            Limpiar
          </Action>
        )}
      </div>

      <p className="mb-4 text-end text-sm text-muted-foreground">
        {" "}
        {selectedGenres.length} / 5 géneros seleccionados
      </p>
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

          <div className="flex w-full justify-center gap-4">
            {selectedGenres.length >= 5 && (
              <Action
                as="link"
                href="/dashboard/chat"
                variant="primary"
                className="mr-auto"
              >
                Continuar <ArrowRightIcon strokeWidth={3} className="ml-2" />
              </Action>
            )}

            {filteredGenres.length > genresPerPage * page && (
              <Action onClick={() => setPage(page + 1)}>Ver Más</Action>
            )}
            {page > 1 && (
              <Action onClick={() => setPage(page - 1)} variant="secondary">
                Ver Menos
              </Action>
            )}
          </div>
        </div>
      )}

      {(!sortedGenres || !sortedGenres.length || genresCount === 0) && (
        <p className="p-6 text-center text-muted-foreground">
          No hay géneros disponibles. Intenta de nuevo más tarde.
        </p>
      )}
    </>
  );
}
