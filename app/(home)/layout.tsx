import Footer from "@/ui/Footer";
import { AudioWaveformIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header>
        <div className="container py-4">
          <Link
            href="/"
            className="upp flex items-center gap-2 text-xl font-semibold md:text-2xl lg:text-3xl"
          >
            <AudioWaveformIcon className="text-primary" /> TheraSound
          </Link>
        </div>
      </header>

      <div className="relative flex flex-1 items-center justify-center py-12 sm:py-16 lg:py-20">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-12">
            {/* Content Section */}
            {children}

            {/* Image Section */}
            <div className="flex w-full justify-center lg:w-auto lg:justify-end">
              <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96 xl:h-125 xl:w-125">
                <Image
                  src="/svg/hero-image.svg"
                  alt="TheraSound Hero Image"
                  fill
                  className="animate-pulse-slow object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-4 sm:pb-6">
        <Footer />
      </div>
    </div>
  );
}
