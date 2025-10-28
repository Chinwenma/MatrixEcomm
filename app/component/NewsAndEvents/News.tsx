import Link from "next/link";
import HeroSection from "../Hero/Hero";

export default function News() {
  const newsItems = [
    {
      id: 1,
      title: "Grand Official Opening",
      description:
        "Immaculate Heart of Mary Specialist Hospital Nkpor unveils its new state-of-the-art facility...",
      link: "/events",
    },
    {
      id: 2,
      title: "Inaugural Event",
      description:
        "The Immaculate Heart Sisters joyfully commenced operations with a vibrant opening ceremony...",
      link: "/events",
    },
  ];

  return (
    <section className="bg-background text-surface">
      {/* <HeroSection image="/public/nurse.png" title="Event" /> */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-center text-foreground">
          News & Events
        </h2>

        <div className="space-y-8">
          {newsItems.map(({ id, title, description, link }) => (
            <article
              key={id}
              className="bg-background rounded-xl border border-secondary/40 p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
            >
              <h3 className="text-xl font-semibold mb-3 text-surface">
                {title}
              </h3>
              <p className="text-surface/80 text-sm md:text-base mb-4 leading-relaxed">
                {description}
              </p>
              <Link
                href={link}
                className="inline-block text-surface font-semibold bg-secondary px-4 py-2 rounded-md hover:bg-surface hover:text-background transition-colors"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
