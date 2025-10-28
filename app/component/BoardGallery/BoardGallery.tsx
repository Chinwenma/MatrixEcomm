import React from "react";
import Image from "next/image";

interface Director {
  id: number;
  name: string;
  role?: string;
  img: string;
}

const directors: Director[] = [
  {
    id: 1,
    name: "Archbishop Charles Heery. CSSp",
    role: "Founder of the IHM Sisters",
    img: "/nurse.png",
  },
  {
    id: 2,
    name: "Rev Mother Mary Claude Oguh, IHM",
    role: "Superior General",
    img: "/surgeon.jpg",
  },
  {
    id: 3,
    name: "THE CENTRAL ADMINISTRATIVE TEAM",
    // role: "Chief Executive Officer",
    img: "/dietician.jpg",
  },
];

export default function BoardGallery() {
  return (
    <section className="bg-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-foreground mb-12">
          Important Figures and Dignitaries of IHM
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {directors.map(({ id, name, role, img }) => (
            <div
              key={id}
              className="bg-primary rounded-xl shadow-md overflow-hidden border border-secondary/40 hover:shadow-xl hover:scale-[1.03] transition-all text-center"
            >
              <div className="relative w-full h-64">
                <Image src={img} alt={name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-surface">{name}</h3>
                <p className="text-foreground font-medium">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
