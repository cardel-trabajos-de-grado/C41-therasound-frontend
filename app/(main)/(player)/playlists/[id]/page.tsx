import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { Playlist } from "@/models/playlists";
import { notFound, unauthorized } from "next/navigation";
import PlaylistHeader from "./_components/PlaylistHeader";
import { PlaylistTable } from "./_components/PlaylistTable";

interface IPlaylistViewProps {
  params: Promise<{ id: string }>;
}

async function getPlaylist(id: string): Promise<Playlist> {
  const baseUrl = env.NEXT_PUBLIC_API_URL;
  const token = await getUserToken();

  if (!token) {
    unauthorized();
  }

  const res = await fetch(`${baseUrl}/playlists/${id}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    if (res.status === 404 || res.status === 400) {
      notFound();
    }
    throw new Error("Failed to fetch playlist: " + res.statusText);
  }

  return res.json();
}

export default async function PlaylistViewPage({ params }: IPlaylistViewProps) {
  const playlist = await getPlaylist((await params).id);
  return (
    <div className="flex h-full flex-col gap-4">
      <PlaylistHeader playlist={playlist} />
      <div className="flex-1 rounded-lg bg-secondary p-4">
        <PlaylistTable playlist={playlist} />
      </div>
    </div>
  );
}
