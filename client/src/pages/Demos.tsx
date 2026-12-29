import { Link } from "wouter";
import { BraidingDemo } from "@/components/demos/BraidingDemo";
import { MechanicDemo } from "@/components/demos/MechanicDemo";
import { PAGES, usePageMeta } from "@/lib/page-meta";

// Sample businesses, not real clients. Nothing typed or picked in a demo is sent or saved.
const DEMOS = [
  { id: "salon", title: "Braiding salon", blurb: "Clients pick a style, watch it change, see the price, and book with a deposit.", Component: BraidingDemo },
  { id: "auto", title: "Auto repair shop", blurb: "Drivers tap what's wrong, see a price range, and save a drop-off time.", Component: MechanicDemo },
];

export default function Demos() {
  usePageMeta(PAGES.demos);
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Try a website we can build you</h1>
        <p className="text-gray-300 text-lg max-w-2xl mb-4">
          These are sample businesses, so go ahead and book something. Nothing you pick is sent, saved, or charged.
        </p>
        <nav aria-label="Demos" className="demo-jump">
          {DEMOS.map((d) => <a key={d.id} href={`#${d.id}`}>{d.title}</a>)}
        </nav>

        {DEMOS.map(({ id, title, blurb, Component }) => (
          <section key={id} id={id} className="pt-10 scroll-mt-32">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">{title}</h2>
            <p className="text-gray-300 text-lg mb-5">{blurb}</p>
            <Component />
          </section>
        ))}

        <section className="pt-14 pb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Want one for your business?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mb-5">
            Websites start at $499 for five pages. Online booking like this is an add-on, and we give you the price before we start.
          </p>
          <Link href="/book?service=web" className="demo-book">Book a website talk</Link>
        </section>
      </div>
    </div>
  );
}
