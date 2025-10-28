"use client";

import Hero from "../Hero/Hero";
import BoardGallery from "../BoardGallery/BoardGallery";
import { aboutSections } from "@/lib/AboutContent";

export default function About() {
  return (
    <section className="bg-background">
      <Hero image="/nurse.png" title="About Us" />
      <BoardGallery />

      <div className="mx-auto max-w-7xl px-6 lg:px-12 mt-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-surface mb-12">
          About Immaculate Heart of Mary Specialist Hospital
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {aboutSections.map((section, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-8 border border-secondary/40 
              transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <h2 className="text-xl md:text-2xl font-semibold text-surface mb-4">
                {section.title}
              </h2>
              <div className="space-y-3 text-surface/90 leading-relaxed">
                {section.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
