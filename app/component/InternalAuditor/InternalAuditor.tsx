// components/JobPosting.tsx
import React from "react";
import { InternalAuditorData } from "@/lib/InternalAuditor";

interface InternalAuditorProps extends InternalAuditorData {
  onApply?: () => void;
}

const InternalAuditor: React.FC<InternalAuditorProps> = ({
  position,
  location,
  employmentType,
  intro,
  responsibilities,
  requirements,
  howToApply,
  closingStatement,
  buttonLabel,
  onApply,
}) => {
  return (
    <section className="bg-primary py-16 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-surface px-8 py-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {position}
          </h2>
          <p className="text-foreground mt-2 font-medium">
            Join our team of dedicated professionals
          </p>
        </div>
        <div className="p-8 md:p-12 space-y-8 text-gray-700">
          <p className="text-lg leading-relaxed">{intro}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary/40 rounded-lg p-4 text-center">
              <h3 className="text-surface font-semibold">Position</h3>
              <p>{position}</p>
            </div>
            <div className="bg-primary/40 rounded-lg p-4 text-center">
              <h3 className="text-surface font-semibold">Location</h3>
              <p>{location}</p>
            </div>
            <div className="bg-primary/40 rounded-lg p-4 text-center">
              <h3 className="text-surface font-semibold">Employment</h3>
              <p>{employmentType}</p>
            </div>
          </div>
          {responsibilities?.length > 0 && (
            <div>
              <h3 className="text-surface text-xl font-bold mb-3">
                Key Responsibilities:
              </h3>
              <ul className="list-disc list-inside space-y-2">
                {responsibilities.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>
          )}
          {requirements?.length > 0 && (
            <div>
              <h3 className="text-surface text-xl font-bold mb-3">
                Requirements:
              </h3>
              <ul className="list-disc list-inside space-y-2">
                {requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>
          )}
          {howToApply?.length > 0 && (
            <div>
              <h3 className="text-surface text-xl font-bold mb-3">
                How to Apply
              </h3>
              <p>
                Interested candidates should fill out the application form and
                upload:{" "}
              </p>
              <ul className="list-disc list-inside space-y-2">
                {howToApply.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
              <p>Only shortlisted candidates will be contacted.</p>
            </div>
          )}
          {closingStatement && (
            <blockquote className="border-l-4 border-secondary pl-4 italic text-surface">
              {closingStatement}
            </blockquote>
          )}
          <div className="pt-6">
            <button
              onClick={onApply}
              className="bg-secondary text-surface px-8 py-3 rounded-lg font-semibold hover:bg-surface hover:text-white transition"
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternalAuditor;
