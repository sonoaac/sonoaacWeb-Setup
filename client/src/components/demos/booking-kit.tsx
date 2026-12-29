import { useState, type ReactNode } from "react";
import "./demos.css";

/** Shared pieces for the sample business sites. Nothing entered in a demo is sent or saved. */

const DAY = 86_400_000;

/** The next five days the sample business is open (closed Sundays, Christmas, and New Year's Day). */
export function openDays() {
  const days: Date[] = [];
  for (let t = Date.now() + DAY; days.length < 5; t += DAY) {
    const d = new Date(t);
    const holiday = ["11-25", "0-1"].includes(`${d.getMonth()}-${d.getDate()}`);
    if (d.getDay() !== 0 && !holiday) days.push(d);
  }
  return days;
}

const dayName = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short" });
const dayDate = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
export const fullDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

export function Choice({ on, onPick, children, className = "" }: { on: boolean; onPick: () => void; children: ReactNode; className?: string }) {
  return <button type="button" aria-pressed={on} onClick={onPick} className={`sd-choice ${className}`}>{children}</button>;
}

export function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="sd-step">
      <h4><span aria-hidden="true">{n}</span>{title}</h4>
      {children}
    </section>
  );
}

export interface When { day: number; time: string }

export function PickTime({ days, times, value, onChange, fits = () => true }: { days: Date[]; times: string[]; fits?: (time: string) => boolean; value: When | null; onChange: (w: When | null) => void }) {
  const [day, setDay] = useState(0);
  return (
    <>
      <div className="sd-days">
        {days.map((d, i) => (
          <Choice key={i} on={day === i} onPick={() => { setDay(i); onChange(null); }}><b>{dayName(d)}</b><small>{dayDate(d)}</small></Choice>
        ))}
      </div>
      <div className="sd-times">
        {times.map((t, i) => {
          const taken = (i * 3 + day * 2) % 5 === 1 || !fits(t);
          return taken
            ? <button key={t} type="button" disabled className="sd-choice">{t}<span className="sr-only"> not available</span></button>
            : <Choice key={t} on={value?.day === day && value.time === t} onPick={() => onChange({ day, time: t })}>{t}</Choice>;
        })}
      </div>
    </>
  );
}

/** The finish: what the customer gets, and what the business owner gets. */
export function Booked({ title, customer, owner, again }: { title: string; customer: string; owner: [string, string][]; again: () => void }) {
  return (
    <div className="sd-booked" role="status">
      <h4>{title}</h4>
      <div className="sd-both">
        <div>
          <p className="sd-label">Your customer gets this text</p>
          <p className="sd-text">{customer}</p>
        </div>
        <div>
          <p className="sd-label">You get this</p>
          <dl>{owner.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      <button type="button" className="sd-main" onClick={again}>Try it again</button>
    </div>
  );
}

export function Frame({ kind, address, children }: { kind: "salon" | "auto"; address: string; children: ReactNode }) {
  return (
    <div className={`sd sd-${kind}`}>
      <div className="sd-bar"><i /><i /><i /><span>{address}</span></div>
      {children}
    </div>
  );
}
