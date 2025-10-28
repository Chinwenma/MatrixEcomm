import Image from "next/image";
import Link from "next/link";

interface AboutProps {
  img?: string;
  title?: string;
  subtitle?: string;
  body?: string;
  link?: string;
}

export default function AboutComponent({
  img = "/neurologist.jpg",
  title = "IHM Health",
  subtitle = "About Us",
  body = "Immaculate Heart Specialist Hospital Nkpor is owned by the religious institute of the Sisters of Immaculate Heart of Mary Mother of Christ, Nigeria. The Hospital is a response to the demands of the Founder of the religious Institute - Most Rev. Charles Heery, CSSP of blessed memory. He founded the Institute out of the compassion he felt for the sick and needy of our society. This drive he bequeathed to his daughters.",
  link = "/about",
}: AboutProps) {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        {/* Image */}
        <div className="relative w-full md:w-1/3 h-64 md:h-96">
          <Image
            src={img}
            alt={title || "About section image"}
            fill
            priority
            className="object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Text Content */}
        <article className="w-full md:w-2/3 space-y-5 border border-secondary/40 rounded-xl shadow-md p-8 bg-background">
          <h2 className="text-2xl font-bold text-surface">{subtitle}</h2>
          <h3 className="text-lg font-medium text-foreground">{title}</h3>
          <p className="text-surface/80 leading-relaxed">{body}</p>
          <Link
            href={link}
            className="inline-block px-6 py-2 bg-secondary text-surface font-semibold rounded-md hover:bg-surface hover:text-background transition-colors"
          >
            Learn More
          </Link>
        </article>
      </div>
    </section>
  );
}
