import { PlaylistHeaderSkeleton } from "./_components/PlaylistHeader";
import { PlaylistTableSkeleton } from "./_components/PlaylistTable";

export default function PlaylistLoading() {
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col gap-1.5 text-secondary-foreground md:justify-end md:gap-8">
      <PlaylistHeaderSkeleton />
      <div className="flex flex-1 rounded-lg bg-secondary p-4 max-lg:rounded-b-none">
        <PlaylistTableSkeleton />
      </div>
    </div>
  );
}
