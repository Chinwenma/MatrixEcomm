import React from "react";
import Image from "next/image";
import HeroSection from "../Hero/Hero";

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Opening / Inaugural Event",
      date: "11th February 2023",
      description: `The Immaculate Heart Sisters joyfully started the opening journey of the new hospital at Nkpor with an Inaugural Mass. The highlight was the inauguration of the Board of Directors and Advisory Board members of the IHM Sisters Healthcare System by the Superior General, Mother Mary Claude Oguh. The event marked a new beginning in the Institute’s healthcare system, which will be technologically driven to meet current health needs. Coincidentally, the date was the memorial day of Our Lady of Lourdes.`,
      img: "/practioner.jpg",
    },
    {
      id: 2,
      title: "Grand Official Opening",
      date: "11th April 2023",
      description: `The new state-of-the-art hospital building of the Immaculate Heart of Mary Specialist Hospital, Nkpor, was officially opened and blessed. The occasion was attended by dignitaries from all walks of life. His Grace, Archbishop Valerian Okeke, appreciated Mother Mary Claude, the central administrative team, and the Hospital Management Team for the wonderful edifice. He encouraged them to offer service of excellence to the people, translating into spreading the kingdom of God.`,
      img: "/hospital-opening.jpg", // replace with actual image path
    },
  ];

  return (
    <main>
      <HeroSection image="/nurse.png" title="Events" />
      <section className="bg-background py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-foreground mb-12">
            News & Events
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {events.map(({ id, title, date, description, img }) => (
              <article
                key={id}
                className="bg-background rounded-xl shadow-md overflow-hidden border border-secondary/40 hover:shadow-xl hover:scale-[1.02] transition-all"
              >
                {/* Image */}
                <div className="relative w-full h-56">
                  <Image src={img} alt={title} fill className="object-cover" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-surface">{title}</h3>
                  <p className="text-sm text-secondary font-medium">{date}</p>
                  <p className="text-surface/80 leading-relaxed text-sm md:text-base">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
