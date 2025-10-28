export interface JobData {
  position: string;
  location: string;
  employmentType: string;
  intro: string;
  requirements: string[];
  howToApply: string[];
  closingStatement: string;
  buttonLabel: string;
}

export const nurseJob: JobData = {
  position: "Registered Nurse",
  location: "Nkpor, Nigeria",
  employmentType: "Full-time",
  intro:
    "Immaculate Heart of Mary Specialist Hospital is expanding our team of dedicated healthcare professionals. We are seeking passionate and qualified Nurses and Midwives to join us in delivering compassionate, patient-centered care across our wide range of specialties.",
  requirements: [
    "Registered Nurse (RN) or Midwife (RM)",
    "Valid license from the Nursing & Midwifery Council of Nigeria (NMCN)",
    "Specialty certification (ICU, NICU, Theatre, etc.) is an advantage",
    "Strong commitment to compassionate care and teamwork",
  ],
  howToApply: [
    "Fill out the online application form",
    "Attach your CV and credentials",
    "Indicate your area of specialty (if applicable)",
  ],
  closingStatement:
    "At IHM Specialist Hospital, we don’t just treat patients — we care for people with knowledge, compassion, and technology. Come be part of a team where your skills, passion, and dedication will make a lasting difference.",
  buttonLabel: "Apply Now",
};
