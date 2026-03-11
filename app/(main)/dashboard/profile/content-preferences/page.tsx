import { WideLayout } from "@/ui/layouts/WideLayout";
import { Metadata } from "next";
import { ContentPreferences } from "./_components/ContentPreferences";

export const metadata: Metadata = {
  title: "Preferencias de Contenido",
  description:
    "Personaliza tu experiencia en TheraSound ajustando tus preferencias de contenido. Agrega o elimina géneros, artistas y canciones que te gustan o no te gustan para recibir recomendaciones más precisas y disfrutar de una experiencia musical adaptada a tus gustos.",
};

export default function ContentPreferencesPage() {
  return (
    <WideLayout className="pt-8">
      <ContentPreferences />
    </WideLayout>
  );
}
