import type { Metadata } from "next";
import "./globals.css";
import Image from "next/image";
import { ToastProvider } from "@/ui/feedback";

export const metadata: Metadata = {
  title: "TheraSound",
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
      </body>
    </html>
  );
}
