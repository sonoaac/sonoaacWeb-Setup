import LegalSection from "@/components/layout/LegalSection";
import { PAGES, usePageMeta } from "@/lib/page-meta";

const link = "underline underline-offset-2 font-bold text-white";

// Federal rule 16 CFR 701.3 lists what a written warranty must say. Keep every section when editing.
export default function Warranty() {
  usePageMeta(PAGES.warranty);
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-6 py-14 md:py-20">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-5">One-Year Limited Warranty</h1>
        <p className="text-gray-300 text-lg max-w-2xl mb-6">
          For devices you buy through Sonoaac. It is included with your purchase at no separate charge. If your device is accidentally broken in the first year, we replace it one time.
        </p>

        <LegalSection num="01" title="Two kinds of protection">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>The manufacturer's warranty</strong> comes from the company that made your device. Its own document says what it covers and for how long.</li>
            <li><strong>Our warranty</strong> comes from Sonoaac and covers accidental physical breaks, as explained below.</li>
          </ul>
        </LegalSection>

        <LegalSection num="02" title="What we cover">
          <p>Accidental physical damage that breaks the device, such as a cracked screen from a drop.</p>
          <p>We replace the whole device with the same model, or a similar one if yours is no longer available.</p>
          <p><strong>One replacement only.</strong> Each device you buy can be replaced one time. After that, our warranty on it ends, and the replacement device is not covered by our warranty.</p>
        </LegalSection>

        <LegalSection num="03" title="What we don't cover">
          <ul className="list-disc pl-5 space-y-2">
            <li>Software problems, viruses, and malware. We can fix these, but it is a paid service.</li>
            <li>A second replacement, or damage to the replacement device.</li>
            <li>Lost or stolen devices.</li>
            <li>Damage done on purpose.</li>
            <li>Devices that weren't bought through us.</li>
          </ul>
          <p>If a part fails without being broken by accident, that is a claim for the manufacturer's warranty. We'll help you contact them.</p>
        </LegalSection>

        <LegalSection num="04" title="How long it lasts">
          <p>One year from the day you buy the device, or until we replace it, whichever comes first.</p>
        </LegalSection>

        <LegalSection num="05" title="How to make a claim">
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Call or text <a href="tel:+18624238875" className={link}>(862) 423-8875</a> or email{" "}
              <a href="mailto:sonoaacsupport@gmail.com" className={link}>sonoaacsupport@gmail.com</a>.
            </li>
            <li>Tell us what happened, and send your receipt and a photo of the damage.</li>
            <li>We'll look at the device and tell you if it is covered.</li>
            <li>If it is, we replace it one time.</li>
          </ol>
        </LegalSection>

        <LegalSection num="06" title="Your legal rights">
          <p>This warranty gives you specific legal rights, and you may also have other rights which vary from State to State.</p>
        </LegalSection>
      </div>
    </div>
  );
}
