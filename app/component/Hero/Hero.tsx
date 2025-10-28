// components/HeroSection.tsx
import Image from "next/image";

interface HeroSectionProps {
  image: string;
  title: string;
  }

export default function HeroSection({
  image,
  title,
  }: HeroSectionProps) {
  return (
    <section>
      <div className="relative w-full h-66">
        {/* Static background image */}
        <Image src={image} alt={title} fill priority className="object-cover" />

        {/* Text overlay */}
        <div className="bg-black/50 absolute inset-0 flex flex-col items-center justify-center text-white z-10 text-center px-4">
          <h1 className="text-2xl md:text-5xl font-bold mb-4 drop-shadow-lg text-center">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
