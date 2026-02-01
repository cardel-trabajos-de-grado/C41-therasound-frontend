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
      <body className="bg-background">
        <Image
          src="/svg/layered-waves-haikei.svg"
          alt="Decorative layered waves"
          width={1920}
          height={150}
          className="absolute bottom-0 left-0 select-none pointer-events-none z-0"
        />

        <div className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16 lg:py-20 relative">
          <div className="container">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
              {/* Content Section */}
              {children}

              {/* Image Section */}
              <div className="w-full lg:w-auto flex justify-center lg:justify-end">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-125 xl:h-125">
                  <Image
                    src="/svg/hero-image.svg"
                    alt="TheraSound Hero Image"
                    fill
                    className="object-contain drop-shadow-2xl animate-pulse-slow"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
