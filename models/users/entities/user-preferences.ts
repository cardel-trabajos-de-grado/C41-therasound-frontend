import { ISong } from "@/models/songs/song.interface";

export const CONTENT_TYPES = ["songs", "genres", "artists"] as const;
export type ContentType = (typeof CONTENT_TYPES)[number];

export const PREFERENCE_TYPES = ["likes", "dislikes"] as const;
export type PreferenceType = (typeof PREFERENCE_TYPES)[number];

export interface ContentPreferences {
  songs: ISong[];
  artists: string[];
  genres: string[];
}

export interface IUserPreferences {
  id: string;
  userId: string;
  likes: ContentPreferences;
  dislikes: ContentPreferences;
}
