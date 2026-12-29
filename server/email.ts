import nodemailer from 'nodemailer';

// Where messages are delivered
const BUSINESS_EMAIL = 'sonoaacsupport@gmail.com';
// Account that sends them, unless GMAIL_USER is set. Must match GMAIL_APP_PASSWORD.
const DEFAULT_GMAIL_USER = 'sonoaac@gmail.com';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function createTransporter() {
  const user = process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!pass) return null;
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

export async function sendContactEmail(name: string, email: string, message: string) {
  const transporter = createTransporter();
  if (!transporter) throw new Error('GMAIL_APP_PASSWORD is not set');

  await transporter.sendMail({
    from: process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER,
    to: BUSINESS_EMAIL,
    replyTo: email,
    subject: `New message from ${name} — Sonoaac`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `<p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Message:</b></p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
  });

  const smsTo = process.env.ADMIN_PHONE_SMS;
  if (smsTo) {
    await transporter.sendMail({
      from: process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER,
      to: smsTo,
      subject: '',
      text: "New website message. Check sonoaacsupport@gmail.com.",
    }).catch((err) => console.error("Contact text alert failed:", err));
  }
}

export async function sendAdminNotification(subject: string, body: string) {
  const transporter = createTransporter();
  if (!transporter) return;

  await transporter.sendMail({
    from: process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER,
    to: BUSINESS_EMAIL,
    subject,
    text: body,
  });

  const smsTo = process.env.ADMIN_PHONE_SMS;
  if (smsTo) {
    await transporter.sendMail({
      from: process.env.GMAIL_USER ?? DEFAULT_GMAIL_USER,
      to: smsTo,
      subject: '',
      text: "New client form. Check sonoaacsupport@gmail.com.",
    });
  }
}
