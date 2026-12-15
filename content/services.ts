export type Service = {
  slug: string;
  icon: string;
  title: string;
  card: string; // short copy for cards
  body: string; // service page body copy
  includes: string[];
  fit: string; // "Is it right for me?" assessment note
  faq: { q: string; a: string }[];
  emergency?: boolean;
};

const assess =
  "A consultation and examination help your dentist explain which options may be suitable for your oral health, goals and circumstances.";

export const services: Service[] = [
  {
    slug: "general-preventative",
    icon: "tooth",
    title: "General & Preventative Dentistry",
    card: "Routine examinations, professional cleaning, fillings, extractions and preventative guidance to help you maintain a healthy smile.",
    body: "Regular dental visits can help identify concerns early and support long-term oral health. Services include consultations, dental examinations, professional cleaning, fillings, extractions, root canal treatment and preventative care.",
    includes: ["Consultations and dental examinations", "Professional cleaning", "Fillings", "Extractions", "Root canal treatment", "Preventative care and guidance"],
    fit: `Most patients begin with a routine check-up. ${assess}`,
    faq: [],
  },
  {
    slug: "family-childrens",
    icon: "family",
    title: "Family & Children's Dentistry",
    card: "Dental care for adults and children, with an emphasis on prevention, education and positive experiences at every stage of life.",
    body: "We welcome patients at different stages of life, including children and families. Our approach places importance on prevention, oral-health education and helping patients feel informed and comfortable during their visit.",
    includes: ["Care for children and adults", "Oral-health education", "A preventative focus", "Ongoing family care"],
    fit: "If you or your child feels nervous, let the team know beforehand so they can discuss ways to help you feel more comfortable.",
    faq: [{ q: "Do you treat children?", a: "Yes. Novadent's service plan includes children's dentistry and ongoing family care." }],
  },
  {
    slug: "cosmetic-aesthetic",
    icon: "sparkle",
    title: "Cosmetic & Aesthetic Dentistry",
    card: "Options such as teeth whitening, veneers, bonding and smile makeovers, planned around your goals and clinical suitability.",
    body: "If you would like to explore changes to your smile, we offer aesthetic options including teeth whitening, veneers, bonding, crowns, clear aligners and smile makeovers. A consultation helps determine which options may be suitable for your oral health and goals.",
    includes: ["Teeth whitening", "Veneers", "Bonding", "Crowns", "Clear aligners", "Smile makeovers"],
    fit: `Outcomes depend on your teeth, oral health and goals, and cannot be guaranteed. ${assess}`,
    faq: [],
  },
  {
    slug: "restorative",
    icon: "crown",
    title: "Restorative Dentistry",
    card: "Treatments including crowns, bridges, dentures and root canal treatment to help restore function and appearance.",
    body: "Restorative treatments can help repair damaged teeth and restore function. Depending on your needs, options may include crowns, bridges, dentures and root canal treatment. Your dentist will explain the recommended treatment and alternatives.",
    includes: ["Crowns", "Bridges", "Dentures", "Root canal treatment"],
    fit: assess,
    faq: [],
  },
  {
    slug: "implants-oral-surgery",
    icon: "implant",
    title: "Dental Implants & Oral Surgery",
    card: "Advanced treatment options including dental implants, wisdom tooth removal, bone augmentation and soft-tissue grafting, where clinically appropriate.",
    body: "Novadent plans to offer advanced services including dental implants, wisdom tooth removal, soft-tissue grafting and bone augmentation. Suitability depends on an individual clinical assessment and treatment plan.",
    includes: ["Dental implants", "Wisdom tooth removal", "Soft-tissue grafting", "Bone augmentation"],
    fit: "An examination is needed to assess your suitability and discuss the treatment plan, risks, alternatives and costs.",
    faq: [{ q: "Can I get dental implants?", a: "Dental implant treatment is part of the group's planned advanced services. An examination is needed to assess your suitability and discuss the treatment plan, risks, alternatives and costs." }],
  },
  {
    slug: "clear-aligners",
    icon: "aligner",
    title: "Clear Aligners & Invisalign",
    card: "Orthodontic options including clear aligners and Invisalign, subject to assessment and treatment suitability.",
    body: "Clear aligner treatment may help address selected orthodontic concerns. Assessment is required to determine suitability, expected treatment steps, costs and whether Invisalign or another option is appropriate.",
    includes: ["Clear aligner assessment", "Invisalign, where appropriate", "Treatment planning and cost discussion"],
    fit: "Not every concern can be treated with aligners. Assessment determines suitability and costs.",
    faq: [{ q: "Do you offer Invisalign or clear aligners?", a: "Clear aligner and Invisalign treatment are included in the service plan. Suitability and costs depend on an individual assessment." }],
  },
  {
    slug: "emergency",
    icon: "alert",
    emergency: true,
    title: "Emergency Dentistry",
    card: "Dental assessment and care for urgent concerns, subject to availability and clinical assessment.",
    body: "If you have a sudden dental concern, contact the practice for guidance and appointment availability.",
    includes: ["Assessment of urgent dental concerns", "Guidance on the next appropriate step"],
    fit: "Availability depends on the practice and a clinical assessment. Contact the practice to confirm the next step.",
    faq: [{ q: "Do you offer emergency appointments?", a: "Emergency dentistry is included in the service plan. Contact the practice to confirm availability and the next appropriate step." }],
  },
];

// [CONFIRM] emergency guidance with the clinical lead.
export const emergencyWarning =
  "For severe swelling, difficulty breathing or swallowing, or significant facial trauma, seek urgent medical care.";

export const specialistCare = {
  title: "Specialist Care",
  copy: "Visiting endodontic specialists and periodontists may support selected treatment needs. Availability and referral arrangements should be confirmed with the practice.",
};
