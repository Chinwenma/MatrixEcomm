import Image from "next/image";

interface SplitSectionProps {
  image: string;
  alt: string;
  label?: string;
  labelBottom?: string;
  title: string;
  description: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export default function SplitSection({
  image,
  alt,
  label,
  labelBottom,
  title,
  description,
  buttonText,
  onButtonClick,
}: SplitSectionProps) {
  return (
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10 my-12">
      {/* Left: Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <Image
          src={image}
          alt={alt}
          width={500}
          height={400}
          className="rounded-lg shadow-lg object-cover w-full h-auto max-w-md"
        />
      </div>

      {/* Right: Text */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        {label && (
          <span className="inline-block text-red-600 font-semibold uppercase tracking-wide mb-2">
            {label}
          </span>
        )}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
        {buttonText && (
          <button
          onClick={onButtonClick}
          className="bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition"
          >
            {buttonText}
          </button>
        )}
        {labelBottom && (
          <span className="inline-block text-surface text-sm font-semibold uppercase tracking-wide mb-2">
            {labelBottom}
          </span>
        )}
      </div>
    </div>
  );
}
