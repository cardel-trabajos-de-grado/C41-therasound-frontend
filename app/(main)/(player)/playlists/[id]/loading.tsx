import { PlaylistHeaderSkeleton } from "./_components/PlaylistHeader";
import { PlaylistTableSkeleton } from "./_components/PlaylistTable";

export default function PlaylistLoading() {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-secondary-foreground md:justify-end md:gap-2">
      <PlaylistHeaderSkeleton />
      <div className="flex-1 rounded-lg bg-secondary p-4 max-lg:rounded-b-none">
        <PlaylistTableSkeleton />
      </div>
    </div>
  );
}
