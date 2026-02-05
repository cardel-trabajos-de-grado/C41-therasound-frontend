import Image from "next/image";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Image
        src="/svg/layered-waves-haikei.svg"
        alt="Decorative layered waves"
        width={1920}
        height={150}
        className="pointer-events-none absolute bottom-0 left-0 z-0 select-none"
      />

      <div className="relative flex min-h-screen items-center justify-center px-4 py-12 sm:py-16 lg:py-20">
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
    </>
  );
}
