// Single source of truth for site-wide copy and flags. Edit here, not in components.
// Items flagged `confirm: true` are awaiting client verification and must not be shown as fact.

export const site = {
  name: "Novadent Group",
  shortName: "Novadent",
  tagline: "Accessible advanced dentistry. For brighter tomorrows.",
  taglineConfirmed: false,
  url: "https://www.novadent.example", // [CONFIRM] production domain
  // Contact details are placeholders until the client confirms them. Never invent these.
  contact: {
    phone: null as string | null, // e.g. "+27 31 000 0000"
    whatsapp: null as string | null, // digits only, e.g. "27310000000"
    email: null as string | null,
    address: null as string | null,
    hours: "Mon–Fri 8am – 5pm\nSat–Sun 9am – 1pm" as string | null,
    bookingUrl: null as string | null,
  },
  // Flip to true once the client approves the FAQ copy (enables FAQPage JSON-LD).
  faqApproved: false,
  // Flip to true once the lab turnaround is confirmed as a service standard.
  showLabTurnaround: false,
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  // { href: "/team", label: "Our Team" }, // hidden from nav until the team is ready to be shown
  { href: "/practices", label: "Practices" },
  { href: "/patient-information", label: "Info" },
];

export const home = {
  hero: {
    headline: "Your Smile, Our Priority.",
    copy: "At Novadent, we bring together family dentistry, preventative care and advanced dental treatments in a modern, patient-focused environment. From routine check-ups to restorative, surgical and aesthetic dentistry, our goal is to make quality dental care accessible, personalised and comfortable.",
    primary: "Book an Appointment",
    secondary: "Explore Our Services",
  },
  intro: {
    heading: "Complete dental care, centred around you.",
    // Services page hero keeps the original intro wording (not part of the home-page copy change).
    servicesCopy: "Every smile has different needs. Novadent offers a broad range of dental services for individuals and families, with care plans shaped around each patient's needs, priorities and circumstances. We focus on prevention, clear communication and long-term relationships, while offering access to advanced restorative, surgical and aesthetic treatments.",
    copy: "Every smile is unique, and so is the care it deserves. Novadent provides comprehensive dental care for individuals and families, with personalised treatment plans tailored to each patient's needs, priorities and circumstances. We believe in prevention, clear communication and building lasting relationships with our patients. From routine dental care to advanced restorative, surgical and aesthetic treatments, we combine clinical expertise with a patient-centred approach to support healthier smiles at every stage of life.",
  },
  why: {
    heading: "Why choose Novadent?",
    // Each item: bold lead phrase + normal-weight remainder.
    items: [
      { lead: "Comprehensive dental care", rest: " spanning preventive check-ups through to advanced treatment options." },
      { lead: "Experienced clinical leadership", rest: ", including Dr Lyron Moonsamy, bringing approximately 19 years of dental experience." },
      { lead: "Patient-centred care", rest: " focused on clear communication, personalised treatment plans and a welcoming experience." },
      { lead: "Accessible, transparent dentistry", rest: " for both medical-aid and private patients." },
      { lead: "Modern equipment and digital systems", rest: " designed to support efficient processes and a seamless patient journey." },
      { lead: "Family-focused dentistry", rest: " with tailored care for adults and children." },
      // Carabelli Dental Laboratory reference hidden for now (Dec 15, 2026). To restore, swap the rest/link back in:
      // rest: ", supported by Carabelli Dental Laboratory.", link: { text: "Carabelli Dental Laboratory", href: "https://www.carabellidentallab.co.za" }
      { lead: "Faster turnaround times for specialised dental work", rest: "." },
    ],
  },
  cta: {
    heading: "Your next step towards a healthier smile.",
    copy: "Whether you need a routine check-up, want to explore treatment options or have a specific dental concern, our team is here to help you understand your options.",
    button: "Contact Our Team",
  },
};

export const about = {
  headline: "Modern dentistry. Personal care. A healthier future.",
  story: [
    "Novadent was established with a clear purpose: to make quality dentistry accessible, modern and patient-centred. We combine preventative and family dental care with advanced restorative, surgical and aesthetic services, helping patients access care that is tailored to their needs.",
    "We believe good dentistry is about more than treating a problem. It is about building trust, supporting informed decisions, encouraging prevention and creating a positive experience from the first enquiry through to follow-up care.",
    "Our long-term ambition is to build a scalable dental group, beginning in KwaZulu-Natal and expanding to additional locations across South Africa as the group grows.",
  ],
  purpose:
    "To make quality dentistry more accessible, modern and patient-centred by combining clinical excellence, innovation and exceptional patient experiences across our practices.",
  vision:
    "To become a leading dental group recognised for excellence, trust and transforming smiles across communities in South Africa and beyond.",
  mission:
    "To make quality dentistry accessible, modern and patient-centred, combining preventative family care with advanced and aesthetic dentistry. We aim to build long-term patient relationships through personalised treatment, transparent care and an exceptional patient experience.",
};

export const pillars = [
  { icon: "tooth", title: "Clinical excellence", copy: "Experienced clinical leadership and a commitment to appropriate, high-quality dental care across general and advanced treatment needs." },
  { icon: "family", title: "Accessible care", copy: "A focus on making quality dentistry accessible to medical-aid and private patients, with clear communication about treatment options and costs." },
  { icon: "heart", title: "Patient experience", copy: "A welcoming, anxiety-conscious approach that values communication, comfort, convenience and personalised care." },
  { icon: "bulb", title: "Innovation", copy: "Modern dental technology and digital systems designed to support efficient workflows and a better patient journey." },
  { icon: "growth", title: "Sustainable growth", copy: "Building a consistent, scalable model of care that can serve more communities as Novadent expands." },
] as const;

export const team = {
  heading: "Clinical leadership",
  members: [
    {
      name: "Dr Lyron Moonsamy",
      role: "Lead Dentist",
      bio: "Dr Lyron Moonsamy brings approximately 19 years of dental experience, with a focus on advanced dentistry and surgery. His listed qualifications include BChD (UWC) and Invisalign certified through Align Technology.",
      hidden: true, // not shown on the Our Team page yet; remove this line (or set false) to publish
      confirmed: false, // [CONFIRM] bio, qualification wording, registration, headshot, consent
    },
  ],
};

export const practices = {
  heading: "Our practices",
  copy: "Novadent's core practices are planned for KwaZulu-Natal, with a long-term vision to expand across all nine provinces of South Africa, bringing quality, accessible dental care to more communities nationwide.",
  // One record per practice. Contact details are optional and filled in as the client confirms them.
  // Enquiry emails are NOT stored here: they live in server env vars (see app/api/enquiry/route.ts).
  live: [
    { slug: "montpelier", name: "Novadent Montpelier", suburb: "Montpelier", locatedIn: "Located in Medical on Montpelier", address: "217 Montpelier Road, Windermere, Berea, 4001", email: "montpelier@novadentgroup.co.za", phone: "031 005 2720", googleBusinessProfile: "https://share.google/9QA8swUdGfnD8pDsE" },
    { slug: "chatsworth", name: "Novadent Chatsworth", suburb: "Chatsworth", locatedIn: "Located in Apex Medical Centre Chatsworth", address: "22 Commerce Street, Westcliff, Chatsworth, 4092", email: "chatsworth@novadentgroup.co.za", phone: "083 352 5599", googleBusinessProfile: "https://share.google/YUWNgmGgvCHPKHvoq" },
  ] as {
    slug: string;
    name: string;
    suburb: string;
    locatedIn?: string;
    address?: string;
    email?: string;
    phone?: string;
    whatsapp?: string;
    hours?: string;
    services?: string[];
    bookingUrl?: string;
    mapEmbed?: string;
    googleBusinessProfile?: string;
  }[],
};

export const contactPage = {
  headline: "We're here to help you smile with confidence.",
  copy: "Have a question about a treatment, need to arrange a dental visit or want to find the right Novadent practice for you? Contact our team and we'll help you with the next step.",
  consent: "By submitting this form, you agree that Novadent may contact you about your enquiry.",
  reasons: [
    "Book a check-up",
    "Ask about a treatment",
    "Dental emergency",
    "Medical aid or payment question",
    "Something else",
  ],
};
