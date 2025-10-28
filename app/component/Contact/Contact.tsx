import React from "react";
import Image from "next/image";

export default function Contact() {
  return (
    <section className="relative w-full h-96">
      {/* Background image */}
      <Image
        src="/practioner.jpg" // replace with your image path
        alt="Hospital"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay text */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
        <p className="text-white max-w-xl">
          <span className="font-semibold">Address:</span> 18 Immaculate Heart
          Avenue Nkpor, Idemili North L.G.A Anambra State.
        </p>
        <p className="text-white max-w-xl mt-2">
          For enquiries, feedbacks or more information about our services,
          please reach out to us via the following:
        </p>
      </div>
    </section>
  );
}
