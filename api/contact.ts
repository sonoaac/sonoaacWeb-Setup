import type { IncomingMessage, ServerResponse } from "http";
import nodemailer from "nodemailer";

// Where messages are delivered
const BUSINESS_EMAIL = "sonoaacsupport@gmail.com";
// Account that sends them, unless GMAIL_USER is set. Must match GMAIL_APP_PASSWORD.
const DEFAULT_GMAIL_USER = "sonoaac@gmail.com";

const SEND_FAILED = "Your message didn't send. Please call or text (862) 423-8875.";

const escapeHtml = (value: unknown) =>
  String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function createTransporter() {
  const user = process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) return null;
  return nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
}

export default async function handler(req: IncomingMessage & { body?: any }, res: ServerResponse) {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.end(JSON.stringify({ message: "Method not allowed" }));
  }

  const { name, email, message } = req.body ?? {};

  if (!name || !email || !message) {
    res.statusCode = 400;
    return res.end(JSON.stringify({
      message: "Missing required fields",
      field: !name ? "name" : !email ? "email" : "message",
    }));
  }

  const transporter = createTransporter();
  if (!transporter) {
    console.error("Contact form: GMAIL_APP_PASSWORD is not set, so nothing can be sent.");
    res.statusCode = 503;
    return res.end(JSON.stringify({ message: SEND_FAILED }));
  }

  const from = process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER;
  try {
    await transporter.sendMail({
      from,
      to: BUSINESS_EMAIL,
      replyTo: email,
      subject: `New message from ${name} — Sonoaac Contact Form`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `<p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Message:</b></p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
  } catch (err: any) {
    // Never tell the customer it was sent when it wasn't.
    console.error("Contact email failed:", err?.message ?? err);
    res.statusCode = 502;
    return res.end(JSON.stringify({ message: SEND_FAILED }));
  }

  // The text alert is a bonus: the email already went through.
  const smsTo = process.env.ADMIN_PHONE_SMS;
  if (smsTo) {
    try {
      await transporter.sendMail({
        from,
        to: smsTo,
        subject: "",
        text: "New website message. Check sonoaacsupport@gmail.com.",
      });
    } catch (err: any) {
      console.error("Contact text alert failed:", err?.message ?? err);
    }
  }

  res.statusCode = 201;
  res.end(JSON.stringify({ id: 1, name, email, message, createdAt: new Date().toISOString() }));
}
