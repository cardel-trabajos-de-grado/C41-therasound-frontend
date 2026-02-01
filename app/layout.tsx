import type { Metadata } from "next";
import "./globals.css";
import Image from "next/image";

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
      <body>
        <div className="min-h-screen bg-background flex flex-col relative">
          <Image
            src="/svg/layered-waves-haikei.svg"
            alt="Decorative layered waves"
            width={1920}
            height={150}
            className="absolute bottom-0 left-0 select-none pointer-events-none z-0"
          />{" "}
          <div className="relative z-0">{children}</div>
        </div>
      </body>
    </html>
  );
}
