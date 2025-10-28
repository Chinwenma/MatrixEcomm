export interface InternalAuditorData {
  position: string;
  location: string;
  employmentType: string;
  intro: string;
  responsibilities: string[];
  requirements: string[];
  howToApply: string[];
  closingStatement: string;
  buttonLabel: string;
}

export const internalAuditor: InternalAuditorData = {
  position: " Internal Auditor",
  location: " Nkpor, Anambra State ",
  employmentType: "Full-time",
  intro:
    "Immaculate Heart of Mary Specialist Hospital, Nkpor is a leading healthcare institution committed to excellence in service, accountability, and innovation. We are seeking a diligent and detail-oriented Internal Auditor to strengthen our financial and operational systems, ensuring transparency and efficiency in all hospital processes. ",
  responsibilities: [
    "Conduct regular audits of financial, operational, and compliance processes.",
    "Evaluate internal controls and recommend improvements to strengthen efficiency and safeguard assets.",
    "Review financial statements, accounting records, and supporting documents.",
    "Ensure compliance with hospital policies, professional standards, and regulatory requirements.",
    "Prepare audit reports and present findings with actionable recommendations to management.",
    "Support risk management, fraud detection, and cost-control measures.",
  ],
  requirements: [
    "All requirements for Junior Registrars (above).",
    "Successful completion of primary examinations in Family Medicine or related specialty.",
    "Evidence of previous residency training and relevant experience. ",
    "Strong clinical expertise and ability to provide leadership and mentorship.",
  ],
  howToApply: [
    "Updated CV/Resume",
    "Relevant credentials",
    "Clearly state “Application for Internal Auditor” in the form.",
  ],
  closingStatement:
    "At IHM Specialist Hospital, we believe that accountability builds trust. Join our team and help us uphold the values of excellence, transparency, and stewardship in delivering quality healthcare",
  buttonLabel: "Apply Now",
};
