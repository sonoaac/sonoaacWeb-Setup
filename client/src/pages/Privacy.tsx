import LegalSection from "@/components/layout/LegalSection";
import { PAGES, usePageMeta } from "@/lib/page-meta";

const email = <a href="mailto:sonoaacsupport@gmail.com" className="underline underline-offset-2 font-bold text-white">sonoaacsupport@gmail.com</a>;

export default function Privacy() {
  usePageMeta(PAGES.privacy);
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-6 py-14 md:py-20">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-5">Privacy Policy</h1>
        <p className="text-gray-300 text-lg max-w-2xl mb-3">
          We don't track you. This site has no ads, no analytics, and sets no cookies of its own. We only get what you choose to send us.
        </p>
        <p className="text-gray-300 mb-6">Effective December 29, 2026</p>

        <LegalSection num="01" title="What we receive">
          <p>Only what you type and send:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Messages and requests:</strong> your name, email, phone number if you add it, and what you write.</li>
            <li><strong>Bookings:</strong> your name, email, the service you picked, what you need help with, and your address if you want a visit.</li>
            <li><strong>Client forms:</strong> the business and contact details you fill in.</li>
          </ul>
          <p>Please don't send passwords, card numbers, or Social Security numbers through this site.</p>
        </LegalSection>

        <LegalSection num="02" title="How we use it">
          <p>To answer you, schedule your appointment, do the work you asked for, and keep the business records the law requires. We don't sell it, and we don't use it for advertising.</p>
        </LegalSection>

        <LegalSection num="03" title="Cookies and tracking">
          <p>Our site doesn't set cookies or save anything in your browser. We don't use tracking pixels, and we don't build a profile of you.</p>
          <p>The booking calendar is the one exception. It belongs to Calendly, which uses its own cookies. It never loads until you say yes, and we ask every time because we don't save your answer. You can always book by phone or text instead.</p>
          <p>To clear cookies Calendly has already set, delete the cookies for calendly.com in your browser settings.</p>
          <p>Because we don't track anyone, the site works the same whether or not your browser sends a Do Not Track or Global Privacy Control signal.</p>
        </LegalSection>

        <LegalSection num="04" title="IP addresses">
          <p>Every website needs a visitor's IP address to send the page back. Our hosting company, Vercel, handles it to deliver and protect the site. We don't use it to identify, locate, or follow you.</p>
        </LegalSection>

        <LegalSection num="05" title="Companies that help us">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Vercel</strong> hosts this website.</li>
            <li><strong>Google (Gmail)</strong> delivers and stores our email.</li>
            <li><strong>Calendly</strong> runs the booking calendar, if you choose to use it.</li>
          </ul>
          <p>Each has its own privacy policy. We don't share your information with anyone else unless you ask us to or the law requires it.</p>
        </LegalSection>

        <LegalSection num="06" title="Seeing or deleting your information">
          <p>Email {email} and we'll show you what we have, correct it, or delete it. We may need to keep some records, such as invoices, when the law requires it.</p>
        </LegalSection>

        <LegalSection num="07" title="While we work on your device">
          <p>We only open what we need to fix the problem. We don't copy or keep your personal files or passwords, except to make a backup you asked for, and that goes on your drive.</p>
        </LegalSection>

        <LegalSection num="08" title="Children">
          <p>This site is for adults. We don't knowingly collect information from children under 13.</p>
        </LegalSection>

        <LegalSection num="09" title="Changes and questions">
          <p>If this policy changes, we'll post the new version here with a new date. Questions? Email {email} or call or text (862) 423-8875.</p>
        </LegalSection>
      </div>
    </div>
  );
}
