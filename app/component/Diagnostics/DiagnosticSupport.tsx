import Image from "next/image";

interface Diagnostic {
  id: number | string;
  title: string;
  description: string;
  img: string;
}

interface DiagnosticSupportProps {
  diagnostic: Diagnostic[];
}

export default function DiagnosticSupport({ diagnostic }: DiagnosticSupportProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
      {diagnostic.map(({ id, title, description, img }) => (
        <div
          key={id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <div className="relative w-full h-48">
            <Image src={img} alt={title} fill className="object-cover" />
          </div>
          <div className="p-5">
            <h3 className="text-lg font-semibold mb-2 text-[#27445C]">
              {title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
