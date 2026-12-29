import { useMemo, useState } from "react";
import { Booked, Choice, Frame, fullDay, openDays, PickTime, Step, type When } from "./booking-kit";

/** x and y place the pin on the car drawing, in percent. */
const JOBS = [
  { id: "light", name: "Warning light is on", job: "Computer check", low: 90, high: 130, hours: 1, x: 63, y: 48 },
  { id: "brakes", name: "Brakes squeak or grind", job: "Front brake pads", low: 180, high: 290, hours: 2, x: 77.3, y: 77 },
  { id: "start", name: "Won't start", job: "Battery test and replacement", low: 160, high: 260, hours: 1, x: 91, y: 52 },
  { id: "ac", name: "AC blows warm", job: "AC check and recharge", low: 150, high: 240, hours: 2, x: 49, y: 42 },
  { id: "tires", name: "Tires are worn", job: "Four new tires, fitted", low: 420, high: 720, hours: 2, x: 23.8, y: 77 },
  { id: "oil", name: "Due for an oil change", job: "Oil and filter change", low: 55, high: 95, hours: 1, x: 77, y: 48 },
];
const CARS = [{ name: "Car", more: 1 }, { name: "SUV", more: 1.12 }, { name: "Truck", more: 1.22 }];
const PLANS = ["Drop it off", "Wait at the shop", "Need a tow"];
const TIMES = ["7:30 AM", "8:30 AM", "10:00 AM", "1:00 PM", "3:00 PM"];
const near5 = (n: number) => Math.round(n / 5) * 5;

const BODY = [
  "M22 118c0-16 8-22 34-26l26-4 34-32c6-5 12-7 22-7h74c11 0 18 3 26 10l30 30 62 9c26 4 38 12 38 30v14c0 5-3 8-8 8H30c-5 0-8-3-8-8z",
  "M22 112c0-14 4-20 12-22l12-4 24-38c4-6 9-8 18-8h142c10 0 16 3 22 10l28 38 54 8c24 4 34 12 34 30v18c0 5-3 8-8 8H30c-5 0-8-3-8-8z",
  "M18 96h134V54c0-7 4-11 11-11h52c10 0 16 3 22 10l24 36 66 9c26 4 41 12 41 32v14c0 5-3 8-8 8H26c-5 0-8-3-8-8z",
];
const GLASS = [
  ["M100 86l26-24c4-3 7-4 13-4h28v28z", "M176 58h34c8 0 12 2 17 7l22 21h-73z"],
  ["M66 84l17-28c2-4 5-6 11-6h62v34z", "M166 50h62c6 0 10 2 14 7l20 27h-96z"],
  ["M163 88V60c0-4 2-6 6-6h12v34z", "M191 54h22c7 0 11 2 15 7l18 27h-55z"],
];

function Car({ type, picked, onPick }: { type: number; picked: string[]; onPick: (id: string) => void }) {
  return (
    <div className="sd-lot"><div className="sd-car">
      <svg viewBox="0 0 370 190" aria-hidden="true">
        <path d="M0 171h370" stroke="#8fa3b1" strokeWidth="2" />
        <ellipse cx="184" cy="170" rx="160" ry="5" fill="#0b1b27" opacity="0.18" />
        <path d={BODY[type]} fill="#1f6f9c" />
        <path d="M24 122h330v8H24z" fill="#17567a" />
        {GLASS[type].map((d) => <path key={d} d={d} fill="#d7ebf5" />)}
        <path d="M171 60v88M254 96v46" stroke="#17567a" strokeWidth="2" />
        <path d="M184 102h18M260 104h15" stroke="#d7ebf5" strokeWidth="4" strokeLinecap="round" />
        <path d="M334 108l17 5v9l-19-2z" fill="#ffe28a" /><path d="M22 106h11v13H22z" fill="#d8392b" />
        {[88, 286].map((x) => (
          <g key={x}>
            <circle cx={x} cy="146" r="29" fill="#0f2230" /><circle cx={x} cy="146" r="24" fill="#23333f" /><circle cx={x} cy="146" r="14" fill="#c9d4db" />
            {[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M${x} 146v-13`} stroke="#5b6c78" strokeWidth="4" transform={`rotate(${a} ${x} 146)`} />)}
            <circle cx={x} cy="146" r="4" fill="#23333f" />
          </g>
        ))}
      </svg>
      {JOBS.map((j, i) => (
        <button key={j.id} type="button" className="sd-pin" style={{ left: `${j.x}%`, top: `${j.y}%` }} aria-pressed={picked.includes(j.id)} aria-label={j.name} onClick={() => onPick(j.id)}>{i + 1}</button>
      ))}
    </div></div>
  );
}

export function MechanicDemo() {
  const days = useMemo(openDays, []);
  const [car, setCar] = useState(0);
  const [picked, setPicked] = useState<string[]>(["brakes"]);
  const [plan, setPlan] = useState(PLANS[0]);
  const [when, setWhen] = useState<When | null>(null);
  const [booked, setBooked] = useState(false);

  const jobs = JOBS.filter((j) => picked.includes(j.id));
  const cost = (n: number) => near5(n * CARS[car].more);
  const low = jobs.reduce((n, j) => n + cost(j.low), 0);
  const high = jobs.reduce((n, j) => n + cost(j.high), 0);
  const hours = jobs.reduce((n, j) => n + j.hours, 0);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const vehicle = CARS[car].name === "SUV" ? "SUV" : CARS[car].name.toLowerCase();

  return (
    <Frame kind="auto" address="ridgelineauto.example">
      <header className="sd-head">
        <div><p className="sd-name">Ridgeline Auto</p><p>See the price range before you book. No work starts until you say yes.</p></div>
        <p className="sd-open">Open Monday to Saturday, 7:30 to 5:30</p>
      </header>

      {booked && when ? (
        <Booked
          title="Your spot is saved"
          customer={`Ridgeline Auto: see you ${fullDay(days[when.day])} at ${when.time}. Your estimate is $${low} to $${high}. We'll text you photos and a final price before we start.`}
          owner={[["New job", jobs.map((j) => j.job).join(", ")], ["Vehicle", CARS[car].name], ["When", `${fullDay(days[when.day])}, ${when.time}`], ["Plan", plan], ["Bay time", `About ${hours} ${hours === 1 ? "hour" : "hours"}`], ["Estimate given", `$${low} to $${high}`]]}
          again={() => { setBooked(false); setWhen(null); }}
        />
      ) : (
        <div className="sd-grid">
          <div className="sd-steps">
            <Step n={1} title="What do you drive?">
              <div className="sd-row">{CARS.map((x, i) => <Choice key={x.name} on={car === i} onPick={() => setCar(i)}>{x.name}</Choice>)}</div>
            </Step>
            <Step n={2} title="What's going on with it?">
              <p className="sd-hint">Tap a number on the {vehicle}, or pick from the list. Choose as many as you need.</p>
              <Car type={car} picked={picked} onPick={toggle} />
              <div className="sd-jobs">{JOBS.map((j, i) => <Choice key={j.id} on={picked.includes(j.id)} onPick={() => toggle(j.id)}><i>{i + 1}</i>{j.name}</Choice>)}</div>
            </Step>
            <Step n={3} title="How will you get here?">
              <div className="sd-row">{PLANS.map((x) => <Choice key={x} on={plan === x} onPick={() => setPlan(x)}>{x}</Choice>)}</div>
            </Step>
            <Step n={4} title="Pick a time"><PickTime days={days} times={TIMES} value={when} onChange={setWhen} /></Step>
          </div>
          <aside className="sd-side">
            <div className="sd-sum">
              <p className="sd-label">Your estimate</p>
              {jobs.length === 0 ? <p>Pick a problem to see a price.</p> : (
                <>
                  <ul>{jobs.map((j) => <li key={j.id}><span>{j.job}</span><b>${cost(j.low)} to ${cost(j.high)}</b></li>)}</ul>
                  <p className="sd-price">${low} to ${high}<small>About {hours} {hours === 1 ? "hour" : "hours"} of work</small></p>
                </>
              )}
              <p>{when ? `${fullDay(days[when.day])} at ${when.time}` : "Pick a time to finish"}</p>
              <button type="button" className="sd-main" disabled={!when || jobs.length === 0} onClick={() => setBooked(true)}>Save my spot</button>
              <small>You pay nothing today.</small>
            </div>
          </aside>
        </div>
      )}
    </Frame>
  );
}
