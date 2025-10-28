export interface ResidentDoctorData {
  position: string;
  location: string;
  employmentType: string;
  intro: string;
  requirements: string[];
  seniorRequirements: string[];
  howToApply: string[];
  closingStatement: string;
  buttonLabel: string;
}

export const residentDoctor: ResidentDoctorData = {
  position: "Resident Doctors (Junior & Senior Registrars)",
  location: " Nkpor, Anambra State ",
  employmentType: "Full-time",
  intro:
    "Immaculate Heart of Mary Specialist Hospital, Nkpor is an accredited training centre for Family Medicine Residency and a hub of specialist care across more than 21 medical disciplines. We are seeking committed and motivated Resident Doctors (Junior and Senior Registrars) to join our growing team of professionals dedicated to patient-centered and holistic care.",
  requirements: [
    "MBBS or equivalent degree from a recognized institution.",
    "Full registration and valid practicing license with the Medical and Dental Council of Nigeria (MDCN).",
    "Completion of NYSC or possession of an exemption certificate.",
    "Keen interest in specialization and continuous professional development.",
  ],
  seniorRequirements: [
    "All requirements for Junior Registrars (above).",
    "Successful completion of primary examinations in Family Medicine or related specialty.",
    "Evidence of previous residency training and relevant experience. ",
    "Strong clinical expertise and ability to provide leadership and mentorship.",
  ],
  howToApply: [
    "Fill out the online application form",
    "Clearly indicate: ",
    "Your qualifications",
    "Your current level (Junior Registrar or Senior Registrar)",
    "Your area of specialty (if applicable)",
  ],
  closingStatement:
    "At IHM Specialist Hospital, Nkpor, we believe in growing people as much as we care for patients. As a Resident Doctor here, you will train in a supportive environment that combines compassion, knowledge, and technology — preparing you for excellence in your medical career.",
  buttonLabel: "Apply Now",
};
