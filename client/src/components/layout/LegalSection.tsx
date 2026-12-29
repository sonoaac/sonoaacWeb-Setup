import type { ReactNode } from "react";

/** One numbered section on the Service Agreement and Privacy pages. */
export default function LegalSection({ num, title, children }: { num: string; title: string; children: ReactNode }) {
  return (
    <section className="py-8 border-b border-green-900/25 flex flex-col sm:flex-row gap-2 sm:gap-10">
      <span className="text-sm text-green-900 font-bold shrink-0 sm:mt-1">{num}</span>
      <div className="flex-1">
        <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
        <div className="text-gray-300 text-base leading-relaxed space-y-3">{children}</div>
      </div>
    </section>
  );
}
