import Image from "next/image";

export default function Background() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-1 overflow-hidden">
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <Image
        src="/svg/layered-waves-haikei.svg"
        alt="Decorative layered waves"
        width={1920}
        height={150}
        className="pointer-events-none fixed bottom-0 left-0 -z-1 opacity-30 select-none"
      />
    </>
  );
}
