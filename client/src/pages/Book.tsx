import { useEffect, useRef, useState } from "react";
import { Link, useSearch } from "wouter";
import { CALENDLY_EVENT_URL, loadCalendly } from "@/lib/calendly";
import { PAGES, usePageMeta } from "@/lib/page-meta";

const SERVICES = [
  { id: "it-support",      name: "IT Support",      price: "$99",  detail: "Virus check and removal, resets, backup with hard drive included, Wi-Fi, printers, domains", onSite: true  },
  { id: "device-matching", name: "Device Matching", price: "$199", detail: "The right device, setup, and malware protection. One-year limited warranty when you buy it through us.", onSite: true  },
  { id: "business-it",     name: "Business IT",     price: "$129", detail: "Email, networks, and small teams",             onSite: true  },
  { id: "web",             name: "Web Development", price: "$499", detail: "A custom website for your business",           onSite: false },
] as const;

type ServiceId = (typeof SERVICES)[number]["id"];
type Place = "remote" | "onsite";
type Step = 1 | 2 | 3 | 4;

const STEP_NAMES = ["Service", "Details", "Time"];

const labelClass = "block text-xs font-bold text-green-500 uppercase tracking-[0.2em] mb-2";
const inputClass =
  "w-full px-4 py-3 bg-black border border-green-900 text-white text-base focus:border-green-500 focus:outline-none transition-colors placeholder:text-gray-500";
const primaryClass =
  "px-8 py-4 bg-green-400 text-black font-bold text-xs uppercase tracking-[0.2em] hover:bg-green-300 transition-colors w-full sm:w-auto";
const backClass =
  "px-8 py-4 border border-green-800 text-green-400 font-bold text-xs uppercase tracking-[0.2em] hover:border-green-400 transition-colors w-full sm:w-auto";

export default function Book() {
  usePageMeta(PAGES.book);
  const requested = new URLSearchParams(useSearch()).get("service");
  const preselected = SERVICES.find((s) => s.id === requested)?.id ?? null;

  const [step, setStep] = useState<Step>(preselected ? 2 : 1);
  const [serviceId, setServiceId] = useState<ServiceId | null>(preselected);
  const [place, setPlace] = useState<Place>("remote");
  const [address, setAddress] = useState({ street: "", unit: "", city: "", zip: "" });
  const [issue, setIssue] = useState("");
  const [error, setError] = useState("");
  // Calendly sets its own cookies, so it only loads after a yes. The answer is never saved.
  const [calendarAllowed, setCalendarAllowed] = useState(false);
  const [calendarFailed, setCalendarFailed] = useState(false);

  const topRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  const service = SERVICES.find((s) => s.id === serviceId);
  const isOnSite = !!service?.onSite && place === "onsite";

  const street = address.street.trim();
  const unit = address.unit.trim();
  const area = [address.city.trim(), address.zip.trim()].filter(Boolean).join(" ");
  const fullAddress = [street, unit, area].filter(Boolean).join(", ");

  const summary = service
    ? [
        `${service.name} (starts at ${service.price})`,
        service.onSite ? (isOnSite ? `On site: ${fullAddress}` : "Remote") : null,
        issue.trim(),
      ].filter(Boolean).join(" | ")
    : "";
  // a1 = the first question on the Calendly event. The widget's own prefill option drops it.
  const calendarUrl = `${CALENDLY_EVENT_URL}?a1=${encodeURIComponent(summary)}`;

  const goTo = (next: Step) => {
    setError("");
    setStep(next);
    topRef.current?.scrollIntoView({ block: "start" });
  };

  const submitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (isOnSite && !area) return setError("Please enter your town or ZIP code so we know where to go.");
    if (issue.trim().length < 5) return setError("Please tell us a little about what you need.");
    goTo(3);
  };

  // Show the calendar, with the customer's answers already filled in.
  useEffect(() => {
    if (step !== 3 || !calendarAllowed) return;
    let cancelled = false;
    setCalendarFailed(false);
    loadCalendly()
      .then(() => {
        const el = calendarRef.current;
        if (cancelled || !el || !window.Calendly) return;
        el.innerHTML = "";
        window.Calendly.initInlineWidget({
          url: calendarUrl, // keeps Calendly's own cookie choices visible
          parentElement: el,
        });
      })
      .catch(() => !cancelled && setCalendarFailed(true));
    return () => { cancelled = true; };
  }, [step, calendarUrl, calendarAllowed]);

  // Calendly tells the page when a booking goes through.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") goTo(4);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <section className="px-6 py-10 md:py-16">
        <div ref={topRef} className="max-w-4xl mx-auto scroll-mt-28">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {step === 4 ? "You're Booked." : "Book an Appointment"}
          </h1>
          <p className="text-gray-300 text-sm mb-8">
            {step === 4 ? "Need to change something? " : "Rather talk to someone? "}
            Call or text{" "}
            <a href="tel:+18624238875" className="font-bold text-white underline underline-offset-2 whitespace-nowrap">(862) 423-8875</a>
          </p>

          {step < 4 && (
            <ol className="flex gap-2 mb-10" aria-label="Booking steps">
              {STEP_NAMES.map((name, i) => (
                <li
                  key={name}
                  aria-current={step === i + 1 ? "step" : undefined}
                  className="flex-1 pt-2 text-xs uppercase tracking-[0.12em]"
                  style={{
                    borderTop: `3px solid ${i < step ? "var(--snc-green)" : "#ddd"}`,
                    color: i < step ? "#000" : "#666",
                    fontWeight: step === i + 1 ? 900 : 500,
                  }}
                >
                  {i + 1}. {name}
                </li>
              ))}
            </ol>
          )}

          {step === 1 && (
            <>
              <h2 className="text-xl font-bold text-white mb-5">What do you need help with?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => { setServiceId(s.id); goTo(2); }}
                    className="text-left p-6 border border-green-900 hover:border-green-500 focus-visible:border-green-500 transition-colors"
                  >
                    <span className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="text-base font-bold text-white">{s.name}</span>
                      <span className="text-base font-bold text-white whitespace-nowrap">{s.price}+</span>
                    </span>
                    <span className="block text-gray-300 text-sm">{s.detail}</span>
                  </button>
                ))}
              </div>
              <p className="text-gray-400 text-sm mt-6">
                Prices are starting rates. You get a clear quote before any work begins.
              </p>
            </>
          )}

          {step === 2 && service && (
            <form onSubmit={submitDetails} noValidate className="max-w-2xl space-y-7">
              <h2 className="text-xl font-bold text-white">
                {service.name}, starting at {service.price}
              </h2>

              {service.onSite && (
                <fieldset>
                  <legend className={labelClass}>Where should we help?</legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {([["remote", "Remote", "We connect to your device online"], ["onsite", "On site", "We come to you, NJ area"]] as const).map(
                      ([value, title, sub]) => (
                        <label
                          key={value}
                          className="flex items-start gap-3 p-4 border cursor-pointer"
                          style={{ borderColor: place === value ? "#000" : "#ccc", boxShadow: place === value ? "inset 0 0 0 1px #000" : "none" }}
                        >
                          <input
                            type="radio"
                            name="place"
                            value={value}
                            checked={place === value}
                            onChange={() => { setPlace(value); setError(""); }}
                            className="mt-1"
                          />
                          <span>
                            <span className="block text-sm font-bold text-white">{title}</span>
                            <span className="block text-sm text-gray-300">{sub}</span>
                          </span>
                        </label>
                      ),
                    )}
                  </div>
                </fieldset>
              )}

              {isOnSite && (
                <fieldset>
                  <legend className={labelClass}>Where are you?</legend>
                  <p className="text-gray-300 text-sm mb-4">Your town or ZIP is enough. Add the rest if you'd like.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                    {([
                      ["street", "Street number and name", "address-line1", "sm:col-span-4", 120],
                      ["unit",   "Apt, suite, floor",      "address-line2", "sm:col-span-2", 40],
                      ["city",   "Town or city",           "address-level2", "sm:col-span-4", 80],
                      ["zip",    "ZIP code",               "postal-code",   "sm:col-span-2", 10],
                    ] as const).map(([field, label, autoComplete, span, maxLength]) => (
                      <div key={field} className={span}>
                        <label htmlFor={field} className="block text-sm text-white mb-1">{label}</label>
                        <input
                          id={field}
                          value={address[field]}
                          onChange={(e) => { const { value } = e.target; setAddress((prev) => ({ ...prev, [field]: value })); }}
                          autoComplete={autoComplete}
                          inputMode={field === "zip" ? "numeric" : undefined}
                          maxLength={maxLength}
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                </fieldset>
              )}

              <div>
                <label htmlFor="issue" className={labelClass}>
                  {service.id === "web" ? "What is the website for?" : "What do you need help with?"}
                </label>
                <textarea
                  id="issue"
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  rows={4}
                  maxLength={600}
                  className={inputClass + " resize-none"}
                  placeholder="A sentence or two is fine"
                />
              </div>

              {error && <p role="alert" className="text-red-500 text-sm">{error}</p>}

              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <button type="button" onClick={() => goTo(1)} className={backClass}>Back</button>
                <button type="submit" className={primaryClass}>Choose a Time</button>
              </div>
            </form>
          )}

          {step === 3 && service && (
            <>
              <h2 className="text-xl font-bold text-white mb-2">Pick a time</h2>
              <p className="text-gray-300 text-sm mb-5">
                {service.name}
                {service.onSite && (isOnSite ? `, on site at ${fullAddress}` : ", remote")}.{" "}
                <button type="button" onClick={() => goTo(2)} className="underline underline-offset-2 font-bold text-white">
                  Change details
                </button>
              </p>
              {!calendarAllowed ? (
                <div className="border-2 border-black p-6 md:p-8 max-w-2xl">
                  <h3 className="text-lg font-bold text-white mb-3">Is it OK to load the calendar?</h3>
                  <p className="text-gray-300 text-base mb-3">
                    The calendar is run by Calendly. It uses cookies and will receive your IP address and the details you just entered.
                    Our own site doesn't track you.
                  </p>
                  <p className="text-gray-300 text-base mb-6">
                    By booking, you agree to our{" "}
                    <Link href="/service-agreement" className="underline underline-offset-2 font-bold text-white">Service Agreement</Link>. See our{" "}
                    <Link href="/privacy" className="underline underline-offset-2 font-bold text-white">Privacy Policy</Link>.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button type="button" onClick={() => setCalendarAllowed(true)} className={primaryClass}>Yes, Show Calendar</button>
                    <a href="sms:+18624238875" className={backClass + " text-center"}>No, Text Us Instead</a>
                  </div>
                </div>
              ) : calendarFailed ? (
                <div className="border border-green-900 p-6">
                  <p className="text-white text-sm mb-4">The calendar didn't load. You can open it in a new tab, or call or text us.</p>
                  <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className={primaryClass + " inline-block text-center"}>
                    Open the Calendar
                  </a>
                </div>
              ) : (
                <>
                <p className="text-white text-base mb-4">
                  Calendar not working?{" "}
                  <a href="sms:+18624238875" className="font-bold underline underline-offset-2">Text</a> or{" "}
                  <a href="tel:+18624238875" className="font-bold underline underline-offset-2">call (862) 423-8875</a> and we'll book you.
                </p>
                <div ref={calendarRef} className="w-full" style={{ minWidth: "280px", height: "1000px" }} />
                </>
              )}
            </>
          )}

          {step === 4 && (
            <div className="border border-green-900 p-6 md:p-8 max-w-2xl">
              <p className="text-white text-base mb-3">Check your email for the confirmation and the link to reschedule or cancel.</p>
              {isOnSite && <p className="text-gray-300 text-sm mb-3">We'll contact you before the visit to confirm your address.</p>}
              <p className="text-gray-300 text-sm mb-6">
                Please read the{" "}
                <Link href="/service-agreement" className="underline underline-offset-2 font-bold text-white">Service Agreement</Link>{" "}
                before your appointment.
              </p>
              <Link href="/" className={backClass + " inline-block text-center"}>Back to Home</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
