import Background from "@/ui/Background";
import { ToastProvider } from "@/ui/feedback";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TheraSound",
    template: "%s | TheraSound",
  },
  description: "Tu espacio musical personalizado para el bienestar emocional",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-background">
        <ToastProvider>{children}</ToastProvider>
        <Background />
      </body>
    </html>
  );
}
