"use client";

import { ISong } from "@/models/songs/song.interface";
import { IUserPreferences } from "@/models/users/entities";
import { createContext, useContext, useState } from "react";
import { useToast } from "../feedback";

export interface IUserPreferencesContext {
  likedSongs: ISong[];
  dislikedSongs: ISong[];
  toggleLikedSong: (songId: string) => void;
  toggleDislikedSong: (songId: string) => void;
}

const UserPreferencesContext = createContext<IUserPreferencesContext | undefined>(
  undefined
);

interface IUserPreferencesProps {
  children: React.ReactNode;
  preferences: IUserPreferences;
}
export default function UserPreferencesProvider({
  children,
  preferences,
}: IUserPreferencesProps) {
  const toast = useToast();

  const [likedSongs, setLikedSongs] = useState(preferences.likedSongs);
  const [dislikedSongs, setDislikedSongs] = useState(preferences.dislikedSongs);

  const toggleLikedSong = async (songId: string) => {
    try {
      const response = await fetch(`/api/preferences/songs/liked/${songId}`, {
        method: "PATCH",
      });
      if (!response.ok) {
        throw new Error("Failed to toggle liked song");
      }
      const { data }: { data: IUserPreferences } = await response.json();

      setLikedSongs(data.likedSongs);
      setDislikedSongs(data.dislikedSongs);

      toast.success("Preferencia de canción actualizada");
    } catch (error) {
      console.error("Error toggling liked song:", error);
      toast.error("Error al actualizar la canción. Por favor, inténtalo de nuevo.");
    }
  };

  const toggleDislikedSong = async (songId: string) => {
    try {
      const response = await fetch(`/api/preferences/songs/disliked/${songId}`, {
        method: "PATCH",
      });
      if (!response.ok) {
        throw new Error("Failed to toggle disliked song");
      }
      const { data }: { data: IUserPreferences } = await response.json();

      setDislikedSongs(data.dislikedSongs);
      setLikedSongs(data.likedSongs);

      toast.success("Preferencia de canción actualizada");
    } catch (error) {
      console.error("Error toggling disliked song:", error);
      toast.error("Error al actualizar la canción. Por favor, inténtalo de nuevo.");
    }
  };

  return (
    <UserPreferencesContext.Provider
      value={{
        likedSongs,
        dislikedSongs,
        toggleLikedSong,
        toggleDislikedSong,
      }}
    >
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within a UserPreferencesProvider");
  }
  return context;
}
