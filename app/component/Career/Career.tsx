

/* eslint-disable @typescript-eslint/no-explicit-any */

import { internalAuditor } from "@/lib/InternalAuditor";
import HeroSection from "../Hero/Hero";
import InternalAuditor from "../InternalAuditor/InternalAuditor";
import JobPosting from "../JobPosting/JobPosting";
import MedicalOfficer from "../MedicalOfficer/MedicalOfficer";
import ResidentDoctor from "../ResidentDoctor/ResidentDoctors";
import SplitSection from "../SplitSection/SplitSection";
import { residentDoctor } from "@/lib/ResidentDoctor";
import { medicalOfficerData } from "@/lib/MedicalOfficer";
import { nurseJob } from "@/lib/JobPosting";

// import HeroSection from "../Hero/Hero";
// import SplitSection from "../SplitSection/SplitSection";
// import JobPosting from "../JobPosting/JobPosting";
// import { nurseJob } from "@/lib/JobPosting";
// import MedicalOfficer from "../MedicalOfficer/MedicalOfficer";
// import { medicalOfficerData } from "@/lib/MedicalOfficer";
// import ResidentDoctor from "../ResidentDoctor/ResidentDoctors";
// import { residentDoctor } from "@/lib/ResidentDoctor";
// import InternalAuditor from "../InternalAuditor/InternalAuditor";
// import { internalAuditor } from "@/lib/InternalAuditor";

export default function Career() {
  return (
    <section>
      <HeroSection image="/practioner.jpg" title="Careers" />
      <SplitSection
        image="/nurse.png"
        alt="Nurse caring for patient"
        labelBottom="Join us and experience a career where compassion, respect, and excellence come together."
        title="At Immaculate Heart of Mary Specialist Hospital, we’re committed to building a supportive, inclusive workplace where every team member is valued."
        description="We are an equal opportunity employer and welcome individuals from all backgrounds to grow and thrive with us. Our staff enjoy a positive work environment, fair treatment, professional development, and the chance to make a real impact in healthcare. "
      />
      <JobPosting {...nurseJob} />
      <MedicalOfficer {...medicalOfficerData} />
      <ResidentDoctor {...residentDoctor} />
      <InternalAuditor {...internalAuditor} />
    </section>
  );
}
