import Image from "next/image";

interface HeroSectionProps {
  name: string;
  tagline: string;
  backgroundImage: string;
}

export default function HeroSection({
  name,
  tagline,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <Image
        src={backgroundImage}
        alt="Background"
        fill
        priority
        quality={75}
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="relative z-20 text-center text-white px-6">
        <p className="text-blue-300 tracking-[0.3em] text-sm mb-4 font-light uppercase">
          Recovery Guide
        </p>
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {name}
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-md mx-auto font-light">
          {tagline}
        </p>
      </div>
    </section>
  );
}
