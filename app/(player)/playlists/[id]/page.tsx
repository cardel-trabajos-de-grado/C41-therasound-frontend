import { validatedFetch } from "@/lib/api";
import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { PlaylistSchema } from "@/utils/schemas/playlist";
import { notFound, unauthorized } from "next/navigation";
import PlaylistHeader from "./_components/PlaylistHeader";
import { PlaylistTable } from "./_components/PlaylistTable";

interface IPlaylistViewProps {
  params: Promise<{ id: string }>;
}

async function getPlaylist(id: string) {
  const baseUrl = env.NEXT_PUBLIC_API_URL;
  const token = await getUserToken();

  if (!token) {
    unauthorized();
  }

  const res = await validatedFetch(`${baseUrl}/playlists/${id}`, PlaylistSchema, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Failed to fetch playlist: " + res.statusText);
  }

  return res.data;
}

export default async function PlaylistViewPage({ params }: IPlaylistViewProps) {
  const playlist = await getPlaylist((await params).id);
  return (
    <div className="flex h-full flex-col gap-4">
      <PlaylistHeader playlist={playlist} />
      <div className="flex-1 rounded-lg bg-linear-to-b from-accent/30 to-primary/10 p-4">
        <PlaylistTable songs={playlist.songs} />
      </div>
    </div>
  );
}
