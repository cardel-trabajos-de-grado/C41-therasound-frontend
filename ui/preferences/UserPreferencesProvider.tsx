"use client";

import { ISong } from "@/models/songs/song.interface";
import { IUserPreferences } from "@/models/users/entities";
import { createContext, useContext, useState } from "react";

export interface IUserPreferencesContext {
  likedSongs: ISong[];
  dislikedSongs: ISong[];
  likedArtists: string[];
  dislikedArtists: string[];
  likedGenres: string[];
  dislikedGenres: string[];
  toggleLikedSong: (songId: string) => Promise<void>;
  toggleDislikedSong: (songId: string) => Promise<void>;
  updateLikedGenres: (genres: string[]) => Promise<void>;
  updateDislikedGenres: (genres: string[]) => Promise<void>;
  updateLikedArtists: (artists: string[]) => Promise<void>;
  updateDislikedArtists: (artists: string[]) => Promise<void>;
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
  const [likedSongs, setLikedSongs] = useState(preferences.likedSongs);
  const [dislikedSongs, setDislikedSongs] = useState(preferences.dislikedSongs);
  const [likedArtists, setLikedArtists] = useState(preferences.likedArtists);
  const [dislikedArtists, setDislikedArtists] = useState(preferences.dislikedArtists);
  const [likedGenres, setLikedGenres] = useState(preferences.likedGenres);
  const [dislikedGenres, setDislikedGenres] = useState(preferences.dislikedGenres);

  /**
   * Toggles the liked status of a song for the current user.
   *
   * @param songId - The unique identifier of the song to toggle
   * @returns A promise that resolves when the toggle operation completes
   * @throws {Error} Throws an error if the API request fails or returns a non-ok response
   *
   * @remarks
   * This function sends a PATCH request to the server to toggle a song's liked status.
   * On success, it updates both the likedSongs and dislikedSongs state with the server response.
   *
   * @example
   * ```typescript
   * await toggleLikedSong('song-123');
   * ```
   */
  const toggleLikedSong = async (songId: string): Promise<void> => {
    const response = await fetch(`/api/preferences/songs/liked/${songId}`, {
      method: "PATCH",
    });
    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error toggling liked song:", errorData);
      throw new Error("Failed to toggle liked song:" + errorData.message);
    }
    const { data }: { data: IUserPreferences } = await response.json();

    setLikedSongs(data.likedSongs);
    setDislikedSongs(data.dislikedSongs);
  };

  /**
   * Toggles the disliked status of a song for the current user.
   *
   * @param songId - The unique identifier of the song to toggle
   * @throws {Error} Throws an error if the API request fails, with the message format: "Failed to toggle disliked song: {errorMessage}"
   * @returns {Promise<void>} A promise that resolves when the disliked song status has been toggled and user preferences are updated
   *
   * @remarks
   * This function makes a PATCH request to `/api/preferences/songs/disliked/{songId}` and updates both
   * the disliked and liked songs lists in the component state based on the server response.
   */
  const toggleDislikedSong = async (songId: string): Promise<void> => {
    const response = await fetch(`/api/preferences/songs/disliked/${songId}`, {
      method: "PATCH",
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error("Failed to toggle disliked song: " + errorData.message);
    }
    const { data }: { data: IUserPreferences } = await response.json();

    setDislikedSongs(data.dislikedSongs);
    setLikedSongs(data.likedSongs);
  };

  /**
   * Updates the user's liked genres and syncs the preferences state.
   * @param genres - Array of genre names to set as liked
   * @throws {Error} When the API request fails or returns an error response
   * @returns Promise that resolves when genres are successfully updated
   */
  const updateLikedGenres = async (genres: string[]): Promise<void> => {
    const response = await fetch(`/api/preferences/genres/liked`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ genres }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error("Failed to update liked genres: " + errorData.message);
    }

    const { data }: { data: IUserPreferences } = await response.json();
    setLikedGenres(data.likedGenres);
    setDislikedGenres(data.dislikedGenres);
  };

  /**
   * Updates the user's disliked genres by sending a PATCH request to the server.
   * Upon successful update, refreshes both disliked and liked genres in the local state.
   *
   * @param genres - Array of genre identifiers to set as disliked
   * @returns A promise that resolves when the update is complete
   * @throws {Error} If the API request fails or returns an error response
   */
  const updateDislikedGenres = async (genres: string[]): Promise<void> => {
    const response = await fetch(`/api/preferences/genres/disliked`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ genres }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error("Failed to update disliked genres: " + errorData.message);
    }

    const { data }: { data: IUserPreferences } = await response.json();
    setDislikedGenres(data.dislikedGenres);
    setLikedGenres(data.likedGenres);
  };

  /**
   * Updates the user's list of liked artists.
   * @param artists - Array of artist identifiers to set as liked
   * @throws {Error} When the API request fails or returns an error response
   * @returns Promise that resolves when the preferences are successfully updated
   */
  const updateLikedArtists = async (artists: string[]) => {
    const response = await fetch(`/api/preferences/artists/liked`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ artists }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error("Failed to update liked artists: " + errorData.message);
    }

    const { data }: { data: IUserPreferences } = await response.json();

    setLikedArtists(data.likedArtists);
    setDislikedArtists(data.dislikedArtists);
  };

  /**
   * Updates the list of disliked artists for the current user.
   * @param artists - Array of artist names to mark as disliked
   * @throws {Error} When the API request fails, with message indicating the failure reason
   * @returns {Promise<void>}
   */
  const updateDislikedArtists = async (artists: string[]) => {
    const response = await fetch(`/api/preferences/artists/disliked`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ artists }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error("Failed to update disliked artists: " + errorData.message);
    }

    const { data }: { data: IUserPreferences } = await response.json();

    setDislikedArtists(data.dislikedArtists);
    setLikedArtists(data.likedArtists);
  };

  return (
    <UserPreferencesContext.Provider
      value={{
        likedSongs,
        dislikedSongs,
        likedArtists,
        dislikedArtists,
        likedGenres,
        dislikedGenres,
        toggleLikedSong,
        toggleDislikedSong,
        updateLikedGenres,
        updateDislikedGenres,
        updateLikedArtists,
        updateDislikedArtists,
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
