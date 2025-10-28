export interface MedicalData {
  position: string;
  location: string;
  employmentType: string;
  intro: string;
  requirements: string[];
  howToApply: string[];
  closingStatement: string;
  buttonLabel: string;
}

export const medicalOfficerData: MedicalData = {
  position: "Medical Oficer",
  location: "Nkpor, Anambra State",
  employmentType: "Full-time",
  intro:
    "Immaculate Heart of Mary Specialist Hospital, Nkpor is committed to delivering high-quality, patient centered healthcare driven by compassion, knowledge, and technology. We are inviting applications from qualified and motivated Medical Officers to join our dynamic clinical team.",
  requirements: [
    "MBBS or equivalent medical degree from a recognized institution.",
    "Full registration and current practicing license with the Medical and Dental Council of Nigeria (MDCN).",
    "Completion of NYSC or possession of an exemption certificate.",
    "Strong clinical knowledge and ability to work effectively in a multidisciplinary team. ",
    "emonstrated commitment to patient-centered care, continuous learning, and professional excellence.",
  ],
  howToApply: [
    "Fill out the online application form",
    "Indicate clearly: ",
    "- Your qualifications ",
    "- Your area(s) of interest or specialty (if applicable)",
  ],
  closingStatement:
    "At Immaculate Heart of Mary Specialist Hospital, you will find a supportive environment where your skills, compassion, and expertise will help transform lives and strengthen healthcare delivery in our community.",
  buttonLabel: "Apply Now",
};
