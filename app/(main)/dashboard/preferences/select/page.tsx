import { getUserSession } from "@/lib/session";
import { Heading } from "@/ui/typography/Heading";
import GenreSelectionList from "./_components/GenreSelectionList";

export default async function PreferencesSelectPage() {
  const session = await getUserSession();
  return (
    <section>
      <Heading level={3}>Escoge tus Géneros Favoritos</Heading>
      <p className="mb-6 text-lg text-muted-foreground lg:mb-8">
        Selecciona uno o más géneros para personalizar tus recomendaciones
      </p>
      <GenreSelectionList userPreferences={session.userPreferences} />
    </section>
  );
}
