import { Service } from "@/lib/Services";
import Image from "next/image";
import React from "react";

const ServiceCard: React.FC<Service> = ({ title, description, img }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
    <div className="relative w-full h-48">
      <Image src={img} alt={title} fill className="object-cover" />
    </div>
    <div className="p-5">
      <h3 className="text-lg font-semibold mb-2 text-[#27445C]">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

export default ServiceCard;
