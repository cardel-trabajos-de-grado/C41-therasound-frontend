export function formatPlaylistDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    localeMatcher: "best fit",
  };
  return date.toLocaleDateString(undefined, options);
}
