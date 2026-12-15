// Enquiry endpoint: validates, rejects bots, and emails the enquiry to the chosen practice's inbox via Gmail SMTP.
// All settings are server-side env vars (never exposed to the browser):
//   GMAIL_USER, GMAIL_APP_PASSWORD            the sending Gmail account and its App Password
//   ENQUIRY_EMAIL_MONTPELIER, ENQUIRY_EMAIL_CHATSWORTH, ENQUIRY_EMAIL_NEWLANDS   one inbox per practice
// Never log personal information in production.
import nodemailer from "nodemailer";
import { practices } from "@/content/site";

const URGENT_REASON = "Dental emergency";
const clean = (v: unknown, max = 2000) => String(v ?? "").replace(/\r/g, "").trim().slice(0, max);
const oneLine = (v: unknown, max = 200) => clean(v, max).replace(/\s+/g, " ");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (body.website) return Response.json({ ok: true }); // honeypot: silently accept

  const name = oneLine(body.name);
  const phone = oneLine(body.phone, 50);
  const practice = practices.live.find((p) => p.slug === body.practice);
  if (!name || !phone || !practice || body.consent !== "yes") return Response.json({ ok: false }, { status: 422 });

  const to = process.env[`ENQUIRY_EMAIL_${practice.slug.toUpperCase()}`];
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!to || !user || !pass) {
    console.error(`Enquiry delivery is not configured for ${practice.slug}`);
    return Response.json({ ok: false }, { status: 503 });
  }

  const reason = oneLine(body.reason, 100);
  const urgent = reason === URGENT_REASON;
  const email = oneLine(body.email, 200);
  const subject = `${urgent ? "URGENT: Dental emergency enquiry" : "New website enquiry"} - ${practice.name} - ${name}`;
  const text = [
    `Practice: ${practice.name}`,
    `Reason: ${reason || "Not specified"}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Preferred contact method: ${oneLine(body.method, 50) || "Not specified"}`,
    "",
    "Message:",
    clean(body.message) || "(none)",
  ].join("\n");

  try {
    const transport = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transport.sendMail({
      from: `"Novadent Enquiries" <${user}>`,
      to,
      subject,
      text,
      ...(/^\S+@\S+\.\S+$/.test(email) ? { replyTo: email } : {}),
      ...(urgent ? { priority: "high" as const } : {}),
    });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
