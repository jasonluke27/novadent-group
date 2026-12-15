import { site } from "@/content/site";

const { phone, whatsapp, email } = site.contact;

export const telHref = phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : null;
export const waHref = whatsapp ? `https://wa.me/${whatsapp}` : null;
export const mailHref = email ? `mailto:${email}` : null;
