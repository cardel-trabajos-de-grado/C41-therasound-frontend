"use client";

import {
  ContentPreferences,
  ContentType,
  IUserPreferences,
  PreferenceType,
} from "@/models/users/entities";
import { createContext, useContext, useState } from "react";

export interface IUserPreferencesContext {
  likes: ContentPreferences;
  dislikes: ContentPreferences;
  togglePreference: (
    contentType: ContentType,
    preferenceType: PreferenceType,
    itemId: string
  ) => Promise<void>;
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
  const [likes, setLikes] = useState<ContentPreferences>(preferences.likes);
  const [dislikes, setDislikes] = useState<ContentPreferences>(preferences.dislikes);

  const togglePreference = async (
    contentType: ContentType,
    preferenceType: PreferenceType,
    itemId: string
  ) => {
    const url = `/api/preferences/${preferenceType}/${contentType}/${encodeURIComponent(itemId)}`;
    const response = await fetch(url, {
      method: "PATCH",
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error("Failed to remove preference: " + errorData.message);
    }

    const data = await response.json();

    // Update all preferences to ensure consistency
    setLikes(data.likes);
    setDislikes(data.dislikes);
  };

  return (
    <UserPreferencesContext.Provider
      value={{
        likes,
        dislikes,
        togglePreference,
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
