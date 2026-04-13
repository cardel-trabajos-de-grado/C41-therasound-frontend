import { getUserSession } from "@/lib/session";
import { Heading } from "@/ui/typography/Heading";
import GenreSelectionList from "./_components/GenreSelectionList";

export default async function PreferencesSelectPage() {
  const { preferences } = await getUserSession();
  return (
    <section>
      <div className="sticky bg-background">
        <Heading level={3}>Escoge tus Géneros Favoritos</Heading>
        <p className="mb-6 text-lg text-muted-foreground lg:mb-8">
          Selecciona <strong>al menos 5</strong> géneros para personalizar tus
          recomendaciones
        </p>
      </div>
      <GenreSelectionList userPreferences={preferences} />
    </section>
  );
}
