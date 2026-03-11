import { DashboardSection } from "@/app/(main)/dashboard/_components";
import { env } from "@/lib/env";
import { getUserToken } from "@/lib/session";
import { Song } from "@/models/songs/song.interface";
import { ReturnButton } from "@/ui/ReturnButton";
import { Heading } from "@/ui/typography";
import { formatDuration } from "@/utils/formatters/formatDuration";
import {
  CalendarIcon,
  DiscIcon,
  LucideIcon,
  RadarIcon,
  TimerIcon,
  UserRoundIcon,
} from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { notFound, unauthorized } from "next/navigation";
import { EmotionProbabilitiesChart } from "./_components/EmotionProbabilitiesChart";

interface Props {
  params: Promise<{ id: string }>;
}

async function fetchSong(id: string): Promise<Song> {
  const baseUrl = env.NEXT_PUBLIC_API_URL;
  const token = await getUserToken();

  if (!token) {
    unauthorized();
  }

  const res = await fetch(`${baseUrl}/songs/${id}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    if (res.status === 404 || res.status === 400) {
      notFound();
    } else {
      throw new Error("Failed to fetch song: " + res.statusText);
    }
  }

  return res.json();
}

export default async function SongPage({ params }: Props) {
  const { id } = await params;
  const song = await fetchSong(id);
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col gap-8">
      <header className="mb-6 flex flex-col items-center gap-4">
        <ReturnButton label="Volver a la Playlist" />

        <figure className="h-32 w-32 overflow-hidden rounded-xl">
          <Image src={song.imageUrl} alt={song.title} width={130} height={130} />
        </figure>

        <Heading size={3} className="max-w-md text-center">
          {song.title}
        </Heading>

        <p className="text-center text-muted-foreground">
          Esta canción fue analizada a partir de sus características acústicas —
          incluyendo energía, valencia, tempo, bailabilidad y acústica — para determinar
          su perfil emocional y encontrar el lugar ideal dentro de tu experiencia de
          escucha.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <SongDetail
          title="Artista"
          value={song.artists.map((s) => s.name).join(", ")}
          icon={UserRoundIcon}
        />

        <SongDetail
          title="Duración"
          value={formatDuration(song.durationMs)}
          icon={TimerIcon}
        />

        {song.genres.length > 0 && (
          <SongDetail title="Géneros" value={song.genres.join(", ")} icon={DiscIcon} />
        )}

        <SongDetail
          title="Lanzamiento"
          value={new Date(song.releaseDate).toLocaleDateString()}
          icon={CalendarIcon}
        />
      </div>

      <DashboardSection>
        <div className="space-y-2">
          <Heading level={2} size={4} className="justify-center" icon={RadarIcon}>
            Perfil Emocional
          </Heading>
          <p className="text-center text-muted-foreground">
            Probabilidades de emoción detectadas en esta canción
          </p>
          <EmotionProbabilitiesChart
            probabilities={song.emotionProbabilities}
            dominantEmotion={song.emotion}
          />
        </div>
      </DashboardSection>
    </div>
  );
}

interface SongDetailProps {
  title: string;
  value: string | string[];
  icon: LucideIcon;
}
function SongDetail({ title, value, icon: Icon }: SongDetailProps) {
  return (
    <div className="flex items-start gap-3">
      <figure className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent bg-accent/10 text-accent backdrop-blur-2xl">
        <Icon className="h-5 w-5" />
      </figure>

      <div className="min-w-0 flex-1">
        <span className="text-sm text-muted-foreground uppercase">{title}</span>

        <p className="truncate overflow-hidden font-medium">
          {(Array.isArray(value) && value.join(", ")) || value}
        </p>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const song = await fetchSong(id);

  return {
    title: `${song.title} - Perfil Emocional`,
    description: `Descubre el perfil emocional de "${song.title}" de ${song.artists.map((s) => s.name).join(", ")}. Analizado por IA para revelar las emociones que transmite esta canción.`,
  };
}
