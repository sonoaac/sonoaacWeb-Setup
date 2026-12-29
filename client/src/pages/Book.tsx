import { useMemo, useRef, useState } from "react";
import { Link, useSearch } from "wouter";
import { useSubmitContact } from "@/hooks/use-contact";
import { PAGES, usePageMeta } from "@/lib/page-meta";

const SERVICES = [
  { id: "it-support",      name: "IT Support",      price: "$99",  detail: "Virus check and removal, resets, backup with hard drive included, Wi-Fi, printers, domains", onSite: true  },
  { id: "device-matching", name: "Device Matching", price: "$199", detail: "The right device, setup, and malware protection.", onSite: true  },
  { id: "business-it",     name: "Business IT",     price: "$129", detail: "Email, networks, and small teams",             onSite: true  },
  { id: "web",             name: "Web Development", price: "$499", detail: "A custom website for your business",           onSite: false },
] as const;

type ServiceId = (typeof SERVICES)[number]["id"];
type Place = "remote" | "onsite";
type Step = 1 | 2 | 3 | 4;

const STEP_NAMES = ["Service", "Details", "Time"];

const DAY_PARTS = ["Morning", "Afternoon", "Evening"];

/** The next ten days, starting tomorrow. */
function nextDays() {
  const now = new Date();
  return Array.from({ length: 10 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i + 1));
}
const longDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

const pickStyle = (on: boolean) => ({
  borderColor: on ? "#000" : "#ccc",
  boxShadow: on ? "inset 0 0 0 1px #000" : "none",
  background: on ? "#d8efe0" : "#fff",
});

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
  const days = useMemo(nextDays, []);
  const [day, setDay] = useState<number | null>(null);
  const [dayPart, setDayPart] = useState("");
  const [person, setPerson] = useState({ name: "", email: "", phone: "" });
  const send = useSubmitContact({ quiet: true });

  const topRef = useRef<HTMLDivElement>(null);

  const service = SERVICES.find((s) => s.id === serviceId);
  const isOnSite = !!service?.onSite && place === "onsite";

  const street = address.street.trim();
  const unit = address.unit.trim();
  const area = [address.city.trim(), address.zip.trim()].filter(Boolean).join(" ");
  const fullAddress = [street, unit, area].filter(Boolean).join(", ");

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

  const when = day === null ? "" : `${longDay(days[day])}, ${dayPart.toLowerCase()}`;

  const sendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || send.isPending) return;
    const name = person.name.trim(), email = person.email.trim(), phone = person.phone.trim();
    if (day === null) return setError("Please pick a day.");
    if (!dayPart) return setError("Please pick morning, afternoon, or evening.");
    if (!name) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please check your email address so we can reply.");
    setError("");
    const message = [
      "BOOKING REQUEST",
      `Service: ${service.name} (starts at ${service.price})`,
      `When: ${when}`,
      service.onSite ? `Where: ${isOnSite ? `On site, ${fullAddress}` : "Remote"}` : null,
      phone ? `Phone: ${phone}` : null,
      "",
      issue.trim(),
    ].filter((line) => line !== null).join("\n");
    send.mutate({ name, email, message }, {
      onSuccess: () => goTo(4),
      onError: () => setError("Your request didn't send. Please call or text (862) 423-8875 and we'll book you."),
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <section className="px-6 py-10 md:py-16">
        <div ref={topRef} className="max-w-4xl mx-auto scroll-mt-28">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {step === 4 ? "We Got Your Request." : "Book an Appointment"}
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
              <form onSubmit={sendRequest} noValidate className="max-w-2xl space-y-7">
                <fieldset>
                  <legend className={labelClass}>Which day?</legend>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {days.map((d, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-pressed={day === i}
                        onClick={() => { setDay(i); setError(""); }}
                        className="min-h-[60px] border text-base text-white"
                        style={pickStyle(day === i)}
                      >
                        <span className="block font-bold">{d.toLocaleDateString("en-US", { weekday: "long" })}</span>
                        {d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className={labelClass}>What time of day?</legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {DAY_PARTS.map((part) => (
                      <button
                        key={part}
                        type="button"
                        aria-pressed={dayPart === part}
                        onClick={() => { setDayPart(part); setError(""); }}
                        className="min-h-[52px] border text-base font-bold text-white"
                        style={pickStyle(dayPart === part)}
                      >
                        {part}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="space-y-4">
                  <legend className={labelClass}>How do we reach you?</legend>
                  {([
                    ["name", "Your name", "text", "name", 100],
                    ["email", "Email", "email", "email", 200],
                    ["phone", "Phone (optional)", "tel", "tel", 30],
                  ] as const).map(([field, label, type, autoComplete, maxLength]) => (
                    <div key={field}>
                      <label htmlFor={`book-${field}`} className="block text-base text-white mb-1">{label}</label>
                      <input
                        id={`book-${field}`}
                        type={type}
                        value={person[field]}
                        onChange={(e) => { const { value } = e.target; setPerson((prev) => ({ ...prev, [field]: value })); setError(""); }}
                        autoComplete={autoComplete}
                        maxLength={maxLength}
                        className={inputClass}
                      />
                    </div>
                  ))}
                </fieldset>

                <p className="text-gray-300 text-base">
                  We'll reply to confirm the exact time. By sending this, you agree to our{" "}
                  <Link href="/service-agreement" className="underline underline-offset-2 font-bold text-white">Service Agreement</Link>. See our{" "}
                  <Link href="/privacy" className="underline underline-offset-2 font-bold text-white">Privacy Policy</Link>.
                </p>

                {error && <p role="alert" className="text-red-500 text-base font-bold">{error}</p>}

                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button type="button" onClick={() => goTo(2)} className={backClass}>Back</button>
                  <button type="submit" disabled={send.isPending} className={primaryClass}>
                    {send.isPending ? "Sending..." : "Send My Request"}
                  </button>
                </div>
              </form>
            </>
          )}

          {step === 4 && (
            <div className="border border-green-900 p-6 md:p-8 max-w-2xl">
              <p className="text-white text-base mb-3">You asked for {when}. We'll contact you to confirm the exact time. Your appointment isn't set until we do.</p>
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
