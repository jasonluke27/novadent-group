export const seo = {
  home: { title: "Novadent | Family, Cosmetic & Advanced Dentistry", description: "Discover patient-centred dental care at Novadent, from family and preventative dentistry to restorative, cosmetic and advanced treatment options. Contact your practice to enquire or book." },
  about: { title: "About Novadent | Modern, Patient-Centred Dentistry", description: "Learn about Novadent's purpose, vision and mission: accessible, modern, patient-centred dentistry for individuals and families, beginning in KwaZulu-Natal." },
  services: { title: "Dental Services | Novadent", description: "Explore Novadent's dental services, from general and family dentistry to restorative, cosmetic, implant, aligner and emergency care. Suitability depends on assessment." },
  team: { title: "Our Team | Novadent", description: "Meet the clinical leadership behind Novadent's patient-centred approach to family and advanced dentistry." },
  practices: { title: "Our Practices | Novadent", description: "Novadent practices are planned across KwaZulu-Natal. Contact our team to find the right practice for you." },
  patientInfo: { title: "Patient Information & FAQs | Novadent", description: "Answers to common questions about children's dentistry, medical aid, private payment, implants, aligners and appointments at Novadent." },
  contact: { title: "Contact & Book an Appointment | Novadent", description: "Contact the Novadent team to ask about a treatment, arrange a dental visit or find the right practice for you." },
  practice: (suburb: string) => ({
    title: `Dentist in ${suburb} | Novadent`,
    description: `Visit Novadent in ${suburb} for family, preventative, restorative and cosmetic dentistry. Contact the practice to enquire or book.`,
  }),
};
