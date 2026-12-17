export const seo = {
  home: {
    title: "Dentists in Chatsworth & Montpelier, Durban | Novadent Group",
    description: "Find a family dentist in Chatsworth or on Montpelier Road in Windermere, Durban. Explore dental care options and request an appointment with Novadent.",
  },
  about: {
    title: "About Novadent Group | Family Dentistry in Durban",
    description: "Meet Novadent Group and learn how our Durban practices approach preventative care, family dentistry and planning treatment with each patient.",
  },
  services: {
    title: "Dental Services in Durban | Novadent Group",
    description: "Explore check-ups, fillings, crowns, teeth whitening and other dental care options. Ask our Durban practices about availability and treatment planning.",
  },
  team: {
    title: "Our Dental Team | Novadent Group",
    description: "Contact Novadent in Durban to ask about our dental team and appointments. Clinician profiles are coming soon.",
  },
  practices: {
    title: "Chatsworth & Montpelier Dental Practices | Novadent Durban",
    description: "Find Novadent at 22 Commerce Street in Chatsworth or 217 Montpelier Road in Windermere. Get directions or contact your preferred Durban practice.",
  },
  patientInfo: {
    title: "Dental Visits, Medical Aid & FAQs | Novadent Durban",
    description: "Read answers to common questions about dental appointments, medical aid, private payment and care for children at Novadent in Durban.",
  },
  contact: {
    title: "Request a Dental Appointment in Durban | Novadent Group",
    description: "Call or email Novadent Chatsworth or Montpelier, or send an appointment request to your preferred practice. Choose how you would like us to respond.",
  },
  practice: (suburb: string) => ({
    title: `Dentist in ${suburb} | Novadent`,
    description: `Visit Novadent in ${suburb} for family, preventative, restorative and cosmetic dentistry. Contact the practice to enquire or book.`,
  }),
};
