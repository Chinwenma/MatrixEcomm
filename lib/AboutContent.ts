// lib/aboutContent.ts

export interface AboutSectionData {
  title: string;
  content: string[]; // paragraphs of text
}

export const aboutSections: AboutSectionData[] = [
  {
    title: "About Us",
    content: [
      "Immaculate Heart of Mary Specialist Hospital, Nkpor is a leading healthcare institution dedicated to compassionate, high-quality care. We offer services in over 21 specialist areas, including neurology, cardiology, orthopedics, pediatrics, and more, ensuring comprehensive medical support for individuals and families.",
      "Equipped with modern facilities such as a Digital Mammogram and CT Scan, we provide accurate diagnostics and advanced treatment across a wide spectrum of conditions.",
      "We are also proud to serve as an accredited training centre for Family Medicine Residency, nurturing the next generation of healthcare professionals.",
      "At Immaculate Heart of Mary Specialist Hospital, we blend medical excellence with genuine care, putting your health and healing at the heart of all we do.",
    ],
  },
  {
    title: "History",
    content: [
      "Immaculate Heart Specialist Hospital Nkpor is owned by the Religious Institute of the Sisters of the Immaculate Heart of Mary Mother of Christ Nigeria. The hospital is a response to the demands of the Founder of the Religious Institute Most Rev. Charles Heery, CSSP of blessed memory. He founded the Institute out of compassion for the sick and needy of our society, a legacy he entrusted to his daughters.",
    ],
  },
  {
    title: "Philosophy",
    content: [
      "Provision of holistic health care services in the spirit of compassion and humility.",
    ],
  },
  {
    title: "Vision Statement",
    content: [
      "Our vision is to be a leading healthcare institution in Africa, recognized for excellence in patient-centered and holistic care.",
    ],
  },
  {
    title: "Mission Statement",
    content: [
      "Our mission is to provide exceptional healthcare services, guided by compassion, strengthened by knowledge, and enhanced through modern technology — ensuring quality care for every patient, at all times.",
    ],
  },
];
