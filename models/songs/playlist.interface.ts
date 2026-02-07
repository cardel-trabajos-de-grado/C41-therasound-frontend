import { ISong } from "./song.interface";

export interface IPlaylist {
  id: string;
  userId: string;
  songs: ISong[];
  emotion: string;
  durationMs: number;
  createdAt: string;
}
