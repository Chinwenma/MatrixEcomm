import Image from "next/image";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Obstetrics & Gynecology",
      description:
        "Operated under three wards: Ante-Natal, Post-Natal, and a dedicated Labour Ward.",
      img: "/nurse.png",
    },
    {
      id: 2,
      title: "Surgical Services",
      description:
        "Our surgical unit covers Orthopedics, ENT, Eye Care (including cataract surgery), and other general surgeries.",
      img: "/surgeon.jpg",
    },
    {
      id: 3,
      title: "Ophthalmology",
      description:
        "From vision testing and prescribing glasses to corrective surgeries such as corneal repair and cataract removal.",
      img: "/practioner.jpg",
    },
    {
      id: 4,
      title: "Cardiology",
      description:
        "We treat chest pain, hypertension, heart failure, and valve disorders. Services include ECG, echocardiograms, and CT scans.",
      img: "/dietician.jpg",
    },
    {
      id: 5,
      title: "Pediatrics",
      description:
        "Comprehensive care for children from birth to 16 years, including a Neonatal Intensive Care Unit (NICU).",
      img: "/surgeon.jpg",
    },
    {
      id: 6,
      title: "Mortuary Services",
      description:
        "Professional embalming, dressing, and preparation of the deceased, with support for families during funeral arrangements.",
      img: "/neurologist.jpg",
    },
  ];

  return (
    <section className="bg-background">
      {/* Hero Banner */}
      <div className="relative w-full h-96">
        <Image
          src="/neurologist.jpg"
          alt="Hospital services background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-surface/80 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-foreground text-3xl md:text-4xl font-extrabold drop-shadow-lg mb-2">
            The Best Services
          </h2>
          <p className="text-primary text-lg md:text-xl font-medium drop-shadow-md max-w-2xl">
            We are prompt in attending to patients as they come and we treat
            them without queuing up.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto py-10 px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-surface">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map(({ id, title, description, img }) => (
            <div
              key={id}
              className="bg-background rounded-xl shadow-md overflow-hidden border border-primary/40 hover:shadow-xl hover:scale-105 transition-all"
            >
              <div className="relative w-full h-48">
                <Image src={img} alt={title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 text-surface">
                  {title}
                </h3>
                <p className="text-surface/80 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="/services"
          className="mt-10 block mx-auto w-44 text-center px-6 py-3 rounded-lg font-semibold 
          bg-secondary text-surface hover:bg-surface hover:text-background transition-colors shadow-md"
        >
          Read more...
        </Link>
      </div>
    </section>
  );
}
