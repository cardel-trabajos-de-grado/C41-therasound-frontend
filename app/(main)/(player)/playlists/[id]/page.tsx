import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { Playlist } from "@/models/playlists";
import { notFound, unauthorized } from "next/navigation";
import { PlaylistHeader } from "./_components/PlaylistHeader";
import { PlaylistTable } from "./_components/PlaylistTable";

interface Props {
  params: Promise<{ id: string }>;
}

async function fetchPlaylist(id: string): Promise<Playlist> {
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

export default async function PlaylistViewPage({ params }: Props) {
  const { id } = await params;

  const playlist = await fetchPlaylist(id);

  return (
    <div className="flex h-full flex-col gap-4">
      <PlaylistHeader playlist={playlist} />
      <div className="flex-1 rounded-lg border border-border bg-secondary/70 p-4 pt-6 backdrop-blur-2xl max-lg:rounded-b-none">
        <PlaylistTable playlist={playlist} />
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const playlist = await fetchPlaylist(id);

  if (!playlist) return { title: "Playlist no encontrada" };

  return {
    title: playlist.title,
    description: `Playlist de ${playlist.initialEmotion} a ${playlist.targetEmotion}. Diseñada para reducir activación emocional y mejorar el estado de ánimo de forma gradual.`,
  };
}
