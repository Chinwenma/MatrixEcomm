import Image from "next/image";
import React from "react";
import DiagnosticSupport from "../Diagnostics/DiagnosticSupport";
import ServiceCard from "./ServiceCard";
import { cards, diagnostic, services } from "@/lib/Services";

export default function OurServices() {
  return (
    <section className="bg-background text-foreground">
      {/* Hero Section */}
      <div className="relative w-full h-[24rem] md:h-[32rem]">
        <Image
          src="/neurologist.jpg"
          alt="Hospital services background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-surface/80 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-extrabold drop-shadow-lg mb-3">
            The Best Services
          </h2>
          <p className="text-primary text-base sm:text-lg md:text-xl font-medium drop-shadow-md max-w-2xl leading-relaxed mb-4">
            At Immaculate Heart of Mary Specialist Hospital, Nkpor, we are
            committed to delivering comprehensive healthcare that meets the
            needs of every patient—from routine check-ups to advanced specialist
            care.
          </p>
          <p className="text-primary text-base sm:text-lg md:text-xl font-medium drop-shadow-md max-w-2xl leading-relaxed">
            With a team of highly trained professionals across over 21 medical
            specialties and access to modern diagnostic and treatment
            technologies, we ensure world-class care close to home.
          </p>
        </div>
      </div>

      {/* Clinical Specialties */}
      <div className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-secondary">
          Clinical Specialties
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </div>

      {/* Our Specialties */}
      <div className="bg-surface text-primary w-full py-16 px-4 shadow-lg">
        <div className="flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Our Specialties
          </h2>
          <p className="text-lg md:text-xl font-medium max-w-2xl mb-6">
            We offer quality healthcare services in all fields of Medicine,
            Surgery, Obstetrics & Gynaecology and Paediatrics with up-to-date
            and state-of-the-art facilities to render full evaluation and
            comprehensive diagnoses and treatment.
          </p>
          <p className="text-secondary text-lg md:text-xl font-semibold max-w-2xl">
            “Healing hands, caring hearts.” – Billy Graham
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="py-16 bg-primary/30">
        <div className="container mx-auto px-6 space-y-22">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="flex-shrink-0 w-full md:w-1/2">
                <Image
                  src={card.img}
                  alt={card.title}
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg object-cover w-full h-auto"
                />
              </div>
              {/* Text */}
              <div className="w-full md:w-1/2">
                <div className="bg-background rounded-lg shadow-lg p-6 md:p-8 text-center md:text-left border-l-4 border-secondary">
                  <h3 className="text-surface text-xl md:text-3xl font-bold mb-3">
                    {card.title}
                  </h3>
                  <p className="text-foreground/80 text-sm md:text-base leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Diagnostic and Support */}
      <DiagnosticSupport diagnostic={diagnostic} />
    </section>
  );
}
