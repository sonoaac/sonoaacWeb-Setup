import { isValidElement, type ReactNode } from "react";
import { FAQ_SECTIONS } from "./answers";
import { COMPARE_CATEGORIES } from "./devices";

export const KB_PATH = "/knowledge-base";
export const COMPARE_PATH = `${KB_PATH}/compare`;

export interface Article {
  slug: string;
  /** The full question. Must match a question in answers.tsx. */
  q: string;
  /** Shorter name for the topic list. */
  nav: string;
  /** One or two plain sentences, shown first and used as Google's description. */
  short: string;
  /** Names specific products or prices that go out of date. */
  dated?: boolean;
  body: ReactNode;
  topic: Topic;
}

export interface Topic {
  slug: string;
  name: string;
  blurb: string;
  articles: Article[];
}

type ArticleMeta = Omit<Article, "body" | "topic">;

const TOPIC_META: { slug: string; name: string; blurb: string; articles: ArticleMeta[] }[] = [
  {
    slug: "slow-computer",
    name: "Slow or freezing computer",
    blurb: "Speed, freezes, RAM and SSD",
    articles: [
      { slug: "why-is-my-computer-slow", q: "Why is my computer running slow?", nav: "Why is it running slow?", short: "It is almost always fixable without buying a new one. Swapping an old hard drive for an SSD is often the biggest improvement." },
      { slug: "computer-freezes-then-comes-back", q: "My computer freezes and then comes back — what causes that?", nav: "It freezes, then comes back", short: "Short freezes usually mean the hard drive or memory can't keep up. If they are getting more frequent, the drive may be failing, so back up your files now." },
      { slug: "more-ram-or-ssd", q: "How do I know if I need more RAM or an SSD?", nav: "More RAM or an SSD?", short: "Slow when switching between apps points to RAM. Slow to start up or open files points to needing an SSD. You can have both problems." },
      { slug: "upgrade-laptop-ram-storage", q: "Can I upgrade my laptop's RAM and storage?", nav: "Upgrading RAM and storage", short: "Storage usually can be upgraded. RAM can be too, unless it is soldered in, as it is on MacBooks and most very thin laptops." },
      { slug: "ssd-vs-hard-drive", q: "What is the difference between SSD and HDD?", nav: "SSD or hard drive?", short: "An SSD is much faster, silent, and handles drops better. A hard drive (HDD) costs less for the same space." },
    ],
  },
  {
    slug: "wifi-internet",
    name: "Wi-Fi and internet",
    blurb: "Slow Wi-Fi, routers, extenders",
    articles: [
      { slug: "slow-wifi-router-or-device", q: "My Wi-Fi is slow — is it my router or my device?", nav: "Is it my router or my device?", short: "Test your speed on Wi-Fi, then again with a cable plugged into the router. If the cable is fast, the problem is your Wi-Fi. If both are slow, it is your internet service, modem, or router." },
      { slug: "wifi-extender-or-mesh", q: "What is a WiFi extender and when do I actually need one?", nav: "Do I need an extender?", short: "An extender repeats your Wi-Fi into rooms your router can't reach, but it cuts your speed. For most homes with dead spots, a mesh system works better." },
      { slug: "router-modem-gateway", q: "What is the difference between a router, a modem, and a gateway?", nav: "Router, modem, or gateway?", short: "The modem brings the internet into your home. The router shares it with your devices. A gateway is both in one box." },
      { slug: "2-4-ghz-vs-5-ghz", q: "2.4 GHz vs 5 GHz WiFi — which band should I connect to?", nav: "2.4 GHz or 5 GHz?", short: "Use 5 GHz when you are near the router, because it is faster. Use 2.4 GHz when you are far away or behind several walls, because it reaches further." },
      { slug: "wifi-5-vs-wifi-6", q: "What is the difference between Wi-Fi 5, Wi-Fi 6, and Wi-Fi 6E?", nav: "Wi-Fi 5, 6, or 6E?", short: "Newer versions are faster and handle more devices at once. For most homes Wi-Fi 5 is still fine. Wi-Fi 6 helps most with 10 or more devices." },
      { slug: "add-wifi-to-desktop", q: "How do I add WiFi to a desktop PC that doesn't have it?", nav: "Add Wi-Fi to a desktop", short: "Plug in a USB Wi-Fi adapter for the easiest fix, or install a Wi-Fi card for better speed. If you can run a cable to the router, that is the best option." },
    ],
  },
  {
    slug: "buying-a-device",
    name: "Buying a device",
    blurb: "Laptops, tablets, what specs matter",
    articles: [
      { slug: "laptop-specs-that-matter", q: "What specs should I focus on when buying a laptop?", nav: "What laptop specs matter?", short: "Look for 16GB of RAM, a 512GB SSD, and an Intel Core i5 or AMD Ryzen 5 or better. Don't judge by price alone.", dated: true },
      { slug: "how-much-ram-do-i-need", q: "How much RAM do I actually need?", nav: "How much RAM do I need?", short: "16GB is right for most people. 8GB is enough for light use only, and 32GB is for video editing and other heavy work." },
      { slug: "work-computer-specs", q: "What are the minimum specs for a work or office computer?", nav: "Specs for a work computer", short: "For Teams, Outlook, Word, and Excel, get 16GB of RAM, a 512GB SSD, and an Intel Core i5 or AMD Ryzen 5 or better." },
      { slug: "how-long-do-computers-last", q: "How long should a laptop or desktop last?", nav: "How long should it last?", short: "Budget laptops usually last 3 to 4 years, mid-range laptops 4 to 6, and desktops 7 to 10 or more. Upgrades and care add to that." },
      { slug: "windows-mac-or-chromeos", q: "What is the difference between Windows, macOS, and ChromeOS?", nav: "Windows, Mac, or Chromebook?", short: "Windows runs the most software. Macs have great battery life and work well with iPhones. Chromebooks are cheaper and good for web browsing and school." },
      { slug: "upgrade-to-windows-11", q: "Should I upgrade to Windows 11?", nav: "Upgrade to Windows 11?", short: "Yes, if your computer supports it. Regular Windows 10 support ended in October 2025, and extended security updates run out in October 2027." },
      { slug: "ipad-vs-android-tablet", q: "iPad vs Android tablet — which should I choose?", nav: "iPad or Android tablet?", short: "Choose an iPad if you use an iPhone or Mac. Choose Android if you use an Android phone, want a big screen for less, or need a memory card slot." },
    ],
  },
  {
    slug: "parts-explained",
    name: "Parts explained",
    blurb: "CPU, GPU and NPU in plain words",
    articles: [
      { slug: "what-cpu-cores-mean", q: "What do CPU cores actually mean for everyday use?", nav: "What do CPU cores mean?", short: "More cores let your computer do more things at once. Four cores are enough for everyday use, and eight or more help with gaming and video." },
      { slug: "do-i-need-a-dedicated-gpu", q: "What is a dedicated GPU and do I need one?", nav: "Do I need a dedicated GPU?", short: "It is a separate graphics card with its own memory. You need one for modern games, video editing, or 3D work, not for browsing and email." },
      { slug: "integrated-vs-dedicated-gpu", q: "Integrated vs dedicated GPU: what's the difference and which do I need?", nav: "Integrated or dedicated GPU?", short: "Integrated graphics are built in and save battery. A dedicated GPU is a separate, faster chip that uses more power." },
      { slug: "gpu-cores-on-tablets", q: "What do GPU cores mean on tablets and phones?", nav: "GPU cores on tablets", short: "More GPU cores mean smoother games and faster video exports. For browsing and streaming you won't notice the difference." },
      { slug: "what-is-an-npu", q: "What is an NPU and do I need one?", nav: "What is an NPU?", short: "It is a chip that runs AI features, like background blur on video calls, without using much power. Most new computers already have one.", dated: true },
      { slug: "amd-vs-intel", q: "AMD vs Intel: which CPU should I choose for a desktop build?", nav: "AMD or Intel?", short: "Both are good. AMD usually leads for gaming and uses less power. Intel is competitive for mixed work and can cost less to get started.", dated: true },
      { slug: "best-cpu-gpu-for-gaming", q: "What is the best CPU and GPU combination for gaming?", nav: "CPU and GPU for gaming", short: "Match the two to your budget and screen so neither holds the other back. A Ryzen 5 with an RTX 4060 is a solid pair for 1080p.", dated: true },
      { slug: "best-cpu-gpu-for-video-editing", q: "Best CPU × GPU combo for video editing and creative work?", nav: "CPU and GPU for video editing", short: "It depends on your software. Premiere Pro runs best with NVIDIA graphics, and Final Cut Pro only runs on a Mac.", dated: true },
    ],
  },
  {
    slug: "monitors",
    name: "Monitors",
    blurb: "Specs and multiple screens",
    articles: [
      { slug: "monitor-specs-that-matter", q: "What monitor specs actually matter?", nav: "What monitor specs matter?", short: "For most people, a 27-inch 1440p IPS screen at 60Hz is plenty. Gamers should look for 144Hz or more." },
      { slug: "how-many-monitors", q: "How many monitors can my computer support?", nav: "How many can I connect?", short: "Most laptops can run one or two extra screens, or more with a dock. Desktops with a graphics card can usually run three or more." },
    ],
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    blurb: "Plans, setup and requirements",
    articles: [
      { slug: "what-is-microsoft-365", q: "What is Microsoft 365 and do I actually need it?", nav: "What is it, and do I need it?", short: "It is a subscription for Word, Excel, Outlook, and Teams with online storage. It starts at $9.99 a month for one person or $7 a user for a business." },
      { slug: "microsoft-365-vs-google-workspace", q: "Microsoft 365 vs Google Workspace — which should my business use?", nav: "Microsoft or Google?", short: "Choose Microsoft 365 if you rely on Word, Excel, or working offline. Choose Google Workspace if your team works mostly in the browser." },
      { slug: "microsoft-365-computer-specs", q: "What are the minimum specs to run Microsoft 365 and Teams smoothly?", nav: "What specs does it need?", short: "8GB of RAM is the minimum, but 16GB runs Teams, Outlook, and a browser together without slowing down." },
    ],
  },
];

const answers = new Map(FAQ_SECTIONS.flatMap((s) => s.items).map((item) => [item.q, item]));

export const TOPICS: Topic[] = TOPIC_META.map((meta) => {
  const topic: Topic = { ...meta, articles: [] };
  topic.articles = meta.articles.map((a) => {
    const answer = answers.get(a.q);
    if (!answer) throw new Error(`Knowledge Base: no answer found for "${a.q}"`);
    return { ...a, q: a.q.replace(" — ", ": ").replace(/WiFi/g, "Wi-Fi"), body: answer.a, topic };
  });
  return topic;
});

export const ARTICLES: Article[] = TOPICS.flatMap((t) => t.articles);

const bySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug)!;
export const COMMON: Article[] = [
  "why-is-my-computer-slow",
  "slow-wifi-router-or-device",
  "more-ram-or-ssd",
  "upgrade-to-windows-11",
  "laptop-specs-that-matter",
].map(bySlug);

// ── Search ───────────────────────────────────────────────────────────────────

export interface SearchHit {
  title: string;
  detail: string;
  label: string;
  href: string;
}

interface Entry extends SearchHit {
  titleWords: string[];
  strong: string[];
  weak: string[];
}

const STOP = new Set("a an and are at be by can do does for from get has have how i in is it its me my of on or our should that the this to we what when which who why will with you your vs not".split(" "));

/** Different words people use for the same thing. */
const SAME: Record<string, string> = {
  pc: "computer", desktop: "computer", laptop: "computer", mac: "computer", macbook: "computer", chromebook: "computer",
  sluggish: "slow", lag: "slow", laggy: "slow", lagging: "slow", slower: "slow", freeze: "freez", frozen: "freez", freezing: "freez", hang: "freez", hanging: "freez", stuck: "freez",
  internet: "wifi", wireless: "wifi", network: "wifi", memory: "ram", screen: "monitor", display: "monitor",
  office: "365", o365: "365", malware: "virus", print: "printer", printing: "printer", hdd: "drive", ssd: "drive",
};

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/wi[\s-]fi/g, "wifi")
    .replace(/['’]/g, "")
    .split(/[^a-z0-9.]+/)
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => w && !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}
/** Each word plus its everyday equivalent. */
const expand = (text: string) => words(text).flatMap((w) => (SAME[w] ? [w, SAME[w]] : [w]));

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

let entries: Entry[] | null = null;
function getEntries(): Entry[] {
  if (entries) return entries;
  const keywordsOf = new Map(FAQ_SECTIONS.flatMap((s) => s.items).map((i) => [i.a, i.keywords ?? ""]));
  const services: [string, string, string][] = [
    ["Printer reset and setup", "We reset your printer, reconnect it, and get it printing again.", "printer printing offline jam not working fix"],
    ["Virus check and removal", "Full diagnostics, removal, and protection.", "virus malware hacked popup infected spyware scan"],
    ["Backup with hard drive included", "We copy your files to a drive you keep, up to 1TB.", "backup files photos save copy hard drive lost data"],
    ["Device reset", "A clean reinstall of your computer, ready to use again.", "reset factory reinstall wipe windows computer"],
    ["Domain purchase", "We help you choose, buy, and set up a web address.", "domain website web address url name"],
  ];
  const found: Omit<Entry, "titleWords">[] = [
    ...ARTICLES.map((a) => ({
      title: a.q,
      detail: a.short,
      label: a.topic.name,
      href: `${KB_PATH}/${a.slug}`,
      strong: expand(`${a.q} ${a.nav} ${a.topic.name} ${keywordsOf.get(a.body) ?? ""}`),
      weak: expand(`${a.short} ${textOf(a.body)}`),
    })),
    ...COMPARE_CATEGORIES.map((c) => ({
      title: `Compare ${c.label.toLowerCase()}`,
      detail: c.products.map((p) => p.name).join(", "),
      label: "Compare devices",
      href: `${COMPARE_PATH}?type=${c.id}`,
      strong: expand(`compare ${c.label} buy buying best ${c.products.map((p) => `${p.brand} ${p.name}`).join(" ")}`),
      weak: [],
    })),
    ...services.map(([title, detail, keywords]) => ({
      title,
      detail,
      label: "We can do this for you",
      href: "/services#it-support",
      strong: expand(`${title} ${keywords}`),
      weak: [],
    })),
  ];
  entries = found.map((e) => ({ ...e, titleWords: expand(e.title) }));
  return entries;
}

/** Best matches first. Pages with every word win; otherwise the closest ones are returned. */
export function searchKb(query: string): SearchHit[] {
  const terms = Array.from(new Set(words(query)));
  if (terms.length === 0) return [];
  const has = (list: string[], w: string) => list.some((x) => x === w || (w.length > 2 && x.startsWith(w)));
  const scored = getEntries().map((entry) => {
    let matched = 0;
    let score = 0;
    for (const term of terms) {
      const same = SAME[term];
      const points = has(entry.strong, term) ? 5 : same && has(entry.strong, same) ? 4 : has(entry.weak, term) ? 1 : 0;
      if (points) matched++;
      if (has(entry.titleWords, term) || (same && has(entry.titleWords, same))) score += 4;
      score += points;
    }
    return { entry, matched, score };
  });
  const most = Math.max(...scored.map((s) => s.matched));
  if (most === 0) return [];
  const hits = scored.filter((s) => s.matched === most).sort((a, b) => b.score - a.score);
  // A page that only mentions the word in passing is noise when others are really about it.
  const best = hits[0].score;
  return hits.filter((h) => h.score >= best / 2).slice(0, 12).map((h) => h.entry);
}
