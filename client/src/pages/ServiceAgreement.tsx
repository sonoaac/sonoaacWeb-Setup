import { motion } from "framer-motion";
import { Link } from "wouter";
import Section from "@/components/layout/LegalSection";
import { PAGES, usePageMeta } from "@/lib/page-meta";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 } as any,
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function ServiceAgreement() {
  usePageMeta(PAGES.agreement);
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="px-6 py-20 md:py-32 border-b border-green-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-green-800 block mb-6">
              — Legal
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Service Agreement
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xl mb-4">
              By booking a service, you agree to these terms. Please read them before
              your first appointment.
            </p>
            <p className="text-green-800 text-xs uppercase tracking-[0.2em]">
              Last updated: December 29, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Agreement body */}
      <section className="px-6 py-10 md:py-16">
        <div className="max-w-4xl mx-auto">
          <Section num="01" title="About Sonoaac">
            <p>
              Sonoaac is a registered U.S. business based in New Jersey. We provide IT support, device matching and setup, business IT, and web development.
            </p>
            <p>
              You can buy a device through us or from any store you like. We don't sell software licenses.
            </p>
          </Section>

          <Section num="02" title="Services Provided">
            <p>Services include but are not limited to:</p>
            <ul className="space-y-2 list-disc pl-5 marker:text-green-400">
              {[
                "Remote IT support via Zoom, AnyDesk, or TeamViewer",
                "On-site IT support — home and office visits",
                "Software troubleshooting and OS repair",
                "Virus and malware removal",
                "Device setup, configuration, and optimization",
                "PC and laptop resets",
                "New device setup",
                "Web development and design",
                "Business IT consulting",
                "Device matching and setup",
                "Data backup",
                "Wi-Fi and printer help",
                "Domain purchase and setup",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section num="03" title="Appointments & Scheduling">
            <p>
              All services are performed by appointment only. Clients must book in advance
              through the Sonoaac booking system or by contacting us directly.
            </p>
            <p>
              Walk-in service requests are accepted at Sonoaac's discretion and are subject
              to an additional walk-in charge. Walk-in availability is not guaranteed.
            </p>
            <p>
              Appointment times are confirmed after booking. On-site visit availability
              is subject to location and scheduling. Sonoaac reserves the right to reschedule
              with reasonable notice.
            </p>
            <p>
              Clients should be present and available for the duration of service, particularly
              for on-site visits and remote sessions requiring account access.
            </p>
          </Section>

          <Section num="04" title="Payment & Fees">
            <p>
              Prices on this site are starting prices. We tell you the price before work begins, and we don't add work or cost without your approval.
            </p>
            <p>
              Payment is due at the time of service unless we agree otherwise in writing.
            </p>
            <p>
              Walk-ins cost more than scheduled appointments, and travel fees may apply outside our usual area. We tell you either amount before you agree to it.
            </p>
            <p>
              Parts, software, and subscriptions are your cost and are only bought after you approve them. The items listed as included in section 05 are the exception.
            </p>
          </Section>

          <Section num="05" title="What Is Included">
            <p>
              <strong>Backup drive:</strong> when you order a backup, one hard drive of up to 1TB is included in the price and is yours to keep. If you need more space, we tell you the extra cost first.
            </p>
            <p>
              <strong>Domain:</strong> when you order a domain purchase, the first two years of a standard-price domain are included. After that, you pay the yearly renewal. Domains priced as premium cost extra, and we tell you before buying.
            </p>
            <p>
              <strong>Device Matching:</strong> includes setup and malware protection. No protection stops every threat.
            </p>
            <p>
              <strong>Limited warranty:</strong> devices you buy through us come with the manufacturer's warranty plus our own one-year limited warranty. Ours replaces the device one time if it is accidentally broken in the first year. Software and virus work is not covered and costs extra. Read the <Link href="/warranty" className="underline underline-offset-2 font-bold text-white">full warranty</Link>, or call, text, or email us for a free copy.
            </p>
            <p>
              <strong>Returns:</strong> we tell you the return policy for a device in writing before you pay. Software you buy from another company follows that company's refund policy.
            </p>
          </Section>

          <Section num="06" title="Remote Access Consent">
            <p>
              For remote support sessions, the client grants Sonoaac temporary access to
              their device using agreed tools (Zoom, AnyDesk, TeamViewer, or similar).
            </p>
            <p>
              Remote access is used solely to perform the requested service. Sonoaac will
              not access, copy, or keep personal files, passwords, or data beyond what
              is needed to fix the issue or make a backup you asked for.
            </p>
            <p>
              The client may end the remote session at any time. By initiating a remote
              session, the client acknowledges and consents to this access.
            </p>
          </Section>

          <Section num="07" title="Your Data">
            <p>
              Our <Link href="/privacy" className="underline underline-offset-2 font-bold text-white">Privacy Policy</Link> explains what we receive and how to have it deleted. We don't track you or sell your information.
            </p>
            <p>
              <strong>A reset erases your device.</strong> We ask for your approval before a reset or reinstall. Back up your files first, or order a backup from us and check it before we start.
            </p>
          </Section>

          <Section num="08" title="Limits on Liability">
            <p>
              We work with reasonable care, but we can't promise that every device can be fixed or that every file can be recovered.
            </p>
            <p>
              To the extent New Jersey law allows, we aren't responsible for problems that were there before we started, for failures we didn't cause, or for files that weren't backed up. If we are responsible for a loss, the most we owe is the amount you paid for that service.
            </p>
            <p>
              These limits don't apply to harm caused by our gross negligence, fraud, or intentional acts. They also don't take away your rights under the New Jersey Consumer Fraud Act, any warranty the law gives you, or any other right that New Jersey or federal law says can't be waived.
            </p>
          </Section>

          <Section num="09" title="Client Responsibilities">
            <p>
              Clients are responsible for providing accurate information about their device,
              issue, and environment at the time of booking and during service.
            </p>
            <p>
              For on-site visits, clients must ensure the service area is accessible and
              that relevant devices and accounts are available.
            </p>
            <p>
              Clients are responsible for maintaining account credentials. Sonoaac is not
              responsible for access issues caused by forgotten or changed passwords after
              service completion.
            </p>
          </Section>

          <Section num="10" title="Questions & Disputes">
            <p>
              Email sonoaacsupport@gmail.com or call or text (862) 423-8875. Please contact us first so we can try to fix the problem. You don't give up any legal right by doing that.
            </p>
            <p>
              New Jersey law governs this agreement.
            </p>
          </Section>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.4em] text-green-800 block mb-6">
              — Questions?
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Questions about this agreement?
            </h2>
            <p className="text-gray-300 text-sm mb-8">
              Contact us directly at sonoaacsupport@gmail.com or reach out before your
              first appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <button className="px-8 py-4 bg-green-400 text-black font-bold text-xs uppercase tracking-[0.2em] hover:bg-green-300 transition-colors w-full sm:w-auto">
                  Contact Us
                </button>
              </Link>
              <Link href="/book">
                <button className="px-8 py-4 border border-green-800 text-green-400 font-bold text-xs uppercase tracking-[0.2em] hover:border-green-400 transition-colors w-full sm:w-auto">
                  Book Consultation
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
