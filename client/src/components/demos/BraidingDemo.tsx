import { useMemo, useState } from "react";
import { Booked, Choice, Frame, fullDay, openDays, PickTime, Step, type When } from "./booking-kit";

const STYLES = [
  { id: "box", name: "Box braids", from: 140, hours: 4, sample: 8 },
  { id: "knotless", name: "Knotless braids", from: 170, hours: 5, sample: 17 },
  { id: "twists", name: "Two-strand twists", from: 110, hours: 3, sample: 7 },
  { id: "cornrows", name: "Cornrows", from: 70, hours: 2, sample: 11 },
] as const;
const LENGTHS = [{ name: "Shoulder", add: 0, hours: 0, px: 62 }, { name: "Mid-back", add: 30, hours: 1, px: 104 }, { name: "Waist", add: 60, hours: 2, px: 142 }];
const SIZES = [{ name: "Large", add: 0, hours: 0, count: 9 }, { name: "Medium", add: 30, hours: 1, count: 13 }, { name: "Small", add: 70, hours: 2, count: 19 }];
const COLORS = [{ name: "Black", hair: "#1d1416", shine: "#54403f" }, { name: "Brown", hair: "#4a2a1b", shine: "#8d5b3d" }, { name: "Honey", hair: "#9a5c1e", shine: "#dba04e" }, { name: "Burgundy", hair: "#58101f", shine: "#a83a4d" }];
const STYLISTS = ["First available", "Amina", "Grace", "Leila"];
const TIMES = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM"];
const STARTS = [9, 10.5, 12, 13.5, 15];
const CLOSES = 18;
const DEPOSIT = 30;

type StyleId = (typeof STYLES)[number]["id"];

/** A head of hair seen from behind, drawn from the choices so it changes as you pick. */
function Hair({ style, px, count, color, label, close }: { close?: boolean; style: StyleId; px: number; count: number; color: (typeof COLORS)[number]; label?: string }) {
  const rows = style === "cornrows";
  const n = rows ? Math.max(7, Math.round(count * 0.7)) : count;
  const width = (rows ? 58 : 98) / n;
  const strands = Array.from({ length: n }, (_, i) => {
    const t = (i / (n - 1)) * 2 - 1; // -1 left edge, 1 right edge
    const top = 88 + (1 - t * t) * 26;
    const x0 = 100 + t * (rows ? 26 : 45);
    const x1 = 100 + t * (rows ? 30 : 54);
    const bottom = 118 + px - Math.abs(t) * 12;
    const links = Math.round((bottom - top) / (width * 0.8));
    return { t, x0, x1, top, bottom, links };
  });
  return (
    <svg viewBox={close ? "36 14 128 172" : "0 0 200 270"} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path d="M18 270c2-52 26-72 60-80h44c34 8 58 28 60 80z" fill="var(--top)" />
      <path d="M82 128h36v54c0 16-36 16-36 0z" fill="#7a4a32" />
      <ellipse cx="54" cy="92" rx="6" ry="12" fill="#7a4a32" /><ellipse cx="146" cy="92" rx="6" ry="12" fill="#7a4a32" />
      <path d="M100 22c-31 0-47 24-47 56 0 34 19 62 47 62s47-28 47-62c0-32-16-56-47-56z" fill={color.hair} />
      {/* The scalp pattern is what tells these styles apart. */}
      <g fill="none" stroke="#a87455" strokeWidth={style === "box" ? 2.2 : style === "knotless" ? 0.7 : 1.5} opacity="0.85">
        {rows
          ? strands.slice(1).map((s, i) => { const t = (s.t + strands[i].t) / 2; return <path key={i} d={`M${100 + t * 12} 25C${100 + t * 62} 55 ${100 + t * 60} 95 ${100 + t * 27} 132`} />; })
          : <>
              {[46, 68, 90, 112].map((y, r) => { const w = [36, 44, 45, 36][r]; return <path key={y} d={`M${100 - w} ${y}q${w} 13 ${w * 2} 0`} />; })}
              {[-0.66, -0.33, 0, 0.33, 0.66].map((t) => <path key={t} d={`M${100 + t * 26} 27C${100 + t * 60} 58 ${100 + t * 58} 95 ${100 + t * 34} 132`} />)}
            </>}
      </g>
      {strands.map((s, i) => (
        <g key={i}>
          <path d={`M${s.x0} ${s.top}Q${s.x1} ${s.top + 20} ${s.x1} ${s.bottom}`} stroke={color.hair} strokeWidth={width * 0.94} strokeLinecap="round" fill="none" />
          {Array.from({ length: s.links }, (_, k) => {
            const p = (k + 0.5) / s.links;
            const x = (1 - p) ** 2 * s.x0 + 2 * p * (1 - p) * s.x1 + p * p * s.x1;
            const y = s.top + (s.bottom - s.top) * p;
            const side = k % 2 ? 1 : -1;
            const w = width * 0.36;
            return style === "twists"
              ? <path key={k} d={`M${x - w} ${y + w}q${w} ${-w * 0.4} ${w * 2} ${-w * 2}`} stroke={color.shine} strokeWidth={width * 0.24} strokeLinecap="round" fill="none" />
              : <path key={k} d={`M${x + side * w} ${y - w}q${-side * w * 0.5} ${w * 1.5} ${-side * w * 1.3} ${w * 1.7}`} stroke={color.shine} strokeWidth={width * 0.15} strokeLinecap="round" fill="none" />;
          })}
        </g>
      ))}
    </svg>
  );
}

export function BraidingDemo() {
  const days = useMemo(openDays, []);
  const [style, setStyle] = useState(0);
  const [length, setLength] = useState(1);
  const [size, setSize] = useState(1);
  const [color, setColor] = useState(0);
  const [stylist, setStylist] = useState(STYLISTS[0]);
  const [picked, setWhen] = useState<When | null>(null);
  const [booked, setBooked] = useState(false);

  const s = STYLES[style], l = LENGTHS[length], z = SIZES[size], c = COLORS[color];
  const price = s.from + l.add + z.add;
  const hours = s.hours + l.hours + z.hours;
  // A long style has to start early enough to finish before closing.
  const fits = (time: string) => STARTS[TIMES.indexOf(time)] + hours <= CLOSES;
  const when = picked && fits(picked.time) ? picked : null;
  const what = `${s.name}, ${l.name.toLowerCase()}, ${z.name.toLowerCase()}, ${c.name.toLowerCase()}`;

  return (
    <Frame kind="salon" address="crownbraidstudio.example">
      <header className="sd-head">
        <div><p className="sd-name">Crown Braid Studio</p><p>Braids, twists, and cornrows. By appointment.</p></div>
        <p className="sd-open">Open Monday to Saturday, 9 to 6</p>
      </header>

      {booked && when ? (
        <Booked
          title="You're booked"
          customer={`Crown Braid Studio: you're booked for ${s.name.toLowerCase()} on ${fullDay(days[when.day])} at ${when.time}. Please come with hair washed and dry. Reply C to change your time.`}
          owner={[["New booking", what], ["When", `${fullDay(days[when.day])}, ${when.time}`], ["Stylist", stylist], ["Chair time", `About ${hours} hours`], ["Paid now", `$${DEPOSIT} deposit`], ["Due that day", `$${price - DEPOSIT}`]]}
          again={() => { setBooked(false); setWhen(null); }}
        />
      ) : (
        <div className="sd-grid">
          <aside className="sd-side">
            <div className="sd-look"><Hair style={s.id} px={l.px} count={z.count} color={c} label={`Drawing of ${what}`} /></div>
            <div className="sd-sum">
              <p>{what}</p>
              <p className="sd-price">${price}<small>About {hours} hours</small></p>
              <p>{when ? `${fullDay(days[when.day])} at ${when.time}` : "Pick a time to finish"}</p>
              <button type="button" className="sd-main" disabled={!when} onClick={() => setBooked(true)}>Book with ${DEPOSIT} deposit</button>
              <small>The deposit comes off your total.</small>
            </div>
          </aside>
          <div className="sd-steps">
            <Step n={1} title="Pick your style">
              <div className="sd-styles">
                {STYLES.map((x, i) => (
                  <Choice key={x.id} on={style === i} onPick={() => setStyle(i)}>
                    <Hair style={x.id} px={60} count={x.sample} color={c} close />
                    <span><b>{x.name}</b><small>From ${x.from}</small></span>
                  </Choice>
                ))}
              </div>
            </Step>
            <Step n={2} title="Make it yours">
              <p className="sd-label">Length</p>
              <div className="sd-row">{LENGTHS.map((x, i) => <Choice key={x.name} on={length === i} onPick={() => setLength(i)}>{x.name}{x.add > 0 && <small>+${x.add}</small>}</Choice>)}</div>
              <p className="sd-label">Braid size</p>
              <div className="sd-row">{SIZES.map((x, i) => <Choice key={x.name} on={size === i} onPick={() => setSize(i)}>{x.name}{x.add > 0 && <small>+${x.add}</small>}</Choice>)}</div>
              <p className="sd-label">Color</p>
              <div className="sd-row">{COLORS.map((x, i) => <Choice key={x.name} on={color === i} onPick={() => setColor(i)}><i className="sd-dot" style={{ background: x.shine }} />{x.name}</Choice>)}</div>
            </Step>
            <Step n={3} title="Choose your stylist">
              <div className="sd-row">{STYLISTS.map((x) => <Choice key={x} on={stylist === x} onPick={() => setStylist(x)}>{x}</Choice>)}</div>
            </Step>
            <Step n={4} title="Pick a time"><PickTime days={days} times={TIMES} value={when} onChange={setWhen} fits={fits} />
              <p className="sd-hint sd-after">Your style takes about {hours} hours, so some later times are closed.</p>
            </Step>
          </div>
        </div>
      )}
    </Frame>
  );
}
