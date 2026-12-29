/**
 * The help chat's brain. It runs in the visitor's browser: nothing typed is sent or saved.
 * It never writes its own sentences. It picks the closest written answer, or says it isn't sure.
 */
import { ARTICLES, COMPARE_PATH, KB_PATH } from ".";
import { FAQ_SECTIONS } from "./answers";

export type ServiceId = "it-support" | "device-matching" | "business-it" | "web";

export interface Reply {
  text: string;
  link?: { label: string; href: string };
  /** Which service the Book button opens. Left out when booking makes no sense. */
  book?: ServiceId;
  /** Show Text and Call buttons. */
  contact?: boolean;
  suggestions?: string[];
  sure: boolean;
}

interface Entry {
  id: string;
  reply: Omit<Reply, "sure">;
  service?: ServiceId;
  /** Ways people ask for this. */
  says: string[];
}

const PRICE: Record<ServiceId, string> = {
  "it-support": "IT Support starts at $99, remote or on site.",
  "device-matching": "Device Matching starts at $199. That includes setup and malware protection. The device itself is separate.",
  "business-it": "Business IT starts at $129.",
  web: "Websites start at $499.",
};
const QUOTE = " You get a clear price before any work begins.";

const FIXES: Entry[] = [
  {
    id: "virus", service: "it-support",
    says: ["i have a virus", "remove virus malware spyware", "my computer is infected", "pop ups keep appearing", "ads popping up", "strange popups on my screen", "antivirus found something", "ads everywhere on my computer", "is my computer safe scan it"],
    reply: { text: "Yes, we remove viruses. We check your device, take the virus out, and set up protection. It starts at $99. Until then, don't sign in to your bank on that device.", book: "it-support", contact: true, suggestions: ["Can you do it remotely?", "Will I lose my files?"] },
  },
  {
    id: "scam", service: "it-support",
    says: ["i got scammed", "someone got into my computer", "i was hacked", "a caller said they were microsoft", "i gave a stranger remote access", "someone is in my computer", "i clicked a bad link", "fake warning says call this number", "someone stole my password", "my email got hacked"],
    reply: { text: "Turn off the Wi-Fi on that device now, and don't call any number shown on the screen. If you shared bank or card details, call your bank using the number on your card. Then call or text us and we'll check the device.", book: "it-support", contact: true },
  },
  {
    id: "printer", service: "it-support",
    says: ["my printer won't print", "printer not working", "printer offline", "reset my printer", "connect printer to wifi", "printer is not connecting to computer", "set up a new printer", "paper jam", "scanner not working"],
    reply: { text: "Try this first: turn the printer off, wait 30 seconds, and turn it back on. Make sure it is on the same Wi-Fi as your computer. If it still won't print, we can reset and reconnect it. That starts at $99.", book: "it-support", contact: true, suggestions: ["Inkjet or laser?", "Compare printers"] },
  },
  {
    id: "no-internet", service: "it-support",
    says: ["wifi not working", "no internet connection", "can't connect to wifi", "wifi keeps dropping", "wifi is broken", "internet is down", "computer won't connect to internet", "wifi keeps disconnecting", "lost internet"],
    reply: { text: "Unplug your router, wait 30 seconds, and plug it back in. Give it a few minutes. If every device is still offline, call your internet company first, since the problem may be theirs. If only one device is offline, we can fix that. It starts at $99.", link: { label: "Router or device? How to tell", href: `${KB_PATH}/slow-wifi-router-or-device` }, book: "it-support", contact: true },
  },
  {
    id: "wont-start", service: "it-support",
    says: ["computer won't turn on", "laptop will not start", "black screen", "blue screen error", "computer won't boot", "screen is blank", "computer keeps restarting", "computer shuts off by itself", "computer crashes", "computer keeps crashing", "laptop dead not charging"],
    reply: { text: "Check that it is plugged in, then hold the power button for 10 seconds, let go, and press it once. If it still won't start, call or text us and tell us what you see on the screen. A visit is usually best for this.", book: "it-support", contact: true, suggestions: ["Will I lose my files?", "Do you come to my house?"] },
  },
  {
    id: "password", service: "it-support",
    says: ["forgot my password", "locked out of my computer", "help getting into my email account", "can't log in", "can't sign in to my email", "sign back in to my email", "reset my password", "login problems", "account locked"],
    reply: { text: "We can help you get back in to your own computer or account. Never send us your password. We'll help you type it in yourself.", book: "it-support", contact: true },
  },
  {
    id: "email", service: "it-support",
    says: ["email not working", "set up my email", "can't send or receive email", "outlook won't open", "add email to my phone", "outlook problem", "microsoft 365 setup help"],
    reply: { text: "Yes, we set up and fix email, including Outlook, Gmail, and Microsoft 365. It starts at $99, and we can usually do it remotely.", book: "it-support", contact: true },
  },
  {
    id: "backup", service: "it-support",
    says: ["back up my files", "save my photos", "backup my computer", "copy my files to a hard drive", "is the hard drive included", "how big is the backup drive"],
    reply: { text: "We copy your files to a hard drive that is yours to keep. A drive up to 1TB is included in the price.", book: "it-support", contact: true },
  },
  {
    id: "lost-files", service: "it-support",
    says: ["i lost my files", "recover deleted photos", "will i lose my files", "do i lose my data", "get my pictures back", "data recovery", "does a reset delete everything"],
    reply: { text: "A reset erases the device, so we ask before doing one and can back up your files first. If files are already missing, stop using the device and contact us. We can try, but we can't promise every file can be recovered.", book: "it-support", contact: true, suggestions: ["How do backups work?"] },
  },
  {
    id: "reset", service: "it-support",
    says: ["reset my computer", "factory reset laptop", "wipe my computer", "reinstall windows", "start fresh clean computer", "erase my old computer before selling"],
    reply: { text: "Yes. We do a clean reinstall so your computer is ready to use again. It erases the device, so we back up your files first if you want them.", book: "it-support", contact: true, suggestions: ["How do backups work?"] },
  },
  {
    id: "setup", service: "it-support",
    says: ["set up my new computer", "new laptop setup", "set up new device", "move files to my new computer", "transfer data from old computer to new", "install software programs", "help me set up my ipad", "install microsoft office"],
    reply: { text: "Yes. We set up new computers, laptops, and tablets, install your programs, and move your files over from the old one.", book: "it-support", contact: true },
  },
  {
    id: "network", service: "it-support",
    says: ["set up my router", "install new router", "wifi weak in some rooms", "set up wifi at home", "smart home setup", "wifi doesn't reach upstairs", "dead spots in my house"],
    reply: { text: "Yes. We set up routers and fix weak Wi-Fi around the house. For dead spots, a mesh system usually works best.", link: { label: "Do I need an extender?", href: `${KB_PATH}/wifi-extender-or-mesh` }, book: "it-support", contact: true },
  },
  {
    id: "hardware", service: "it-support",
    says: ["fix cracked screen", "broken laptop screen", "replace battery", "battery wont hold a charge", "battery doesnt last", "battery dies fast", "repair hardware", "keyboard not working", "spilled water on laptop", "fix broken charging port", "loose charger port", "computer making noise", "loud noise", "loud fan", "no sound", "mouse not working"],
    reply: { text: "We look at hardware problems and tell you what a fix would cost before doing anything. Parts are extra. Call or text us with the make and model so we can tell you if it's something we can repair.", book: "it-support", contact: true },
  },
  {
    id: "inkjet-laser",
    says: ["inkjet or laser", "difference between inkjet and laser printers", "which printer should i buy", "best printer for home"],
    reply: { text: "Inkjet is best for photos and printing now and then. Laser is faster and costs less per page, so it suits an office or anyone printing 50 or more pages a week.", link: { label: "Compare printers", href: `${COMPARE_PATH}?type=printers` }, contact: true },
  },
  {
    id: "compare",
    says: ["compare laptops", "compare tablets", "compare printers", "compare devices side by side"],
    reply: { text: "You can put any two laptops, tablets, or printers side by side.", link: { label: "Compare devices", href: COMPARE_PATH }, suggestions: ["What laptop should I buy?"] },
  },
];

const ABOUT: Entry[] = [
  {
    id: "services",
    says: ["what do you do", "what services do you offer", "what can you help with", "what can you fix", "list of services", "tell me about sonoaac", "how can you help me"],
    reply: { text: "We fix computers, viruses, Wi-Fi, printers, and email, at your place or remotely, from $99. We also help you pick and set up a new device from $199, support small businesses from $129, and build websites from $499.", link: { label: "See all services", href: "/services" }, book: "it-support", contact: true },
  },
  {
    id: "price",
    says: ["price", "price list", "what are your prices", "is it price", "price of a visit", "free estimate quote", "how much will it cost to fix my computer", "do you charge by the hour", "is the consultation free"],
    reply: { text: `IT Support starts at $99, Business IT at $129, Device Matching at $199, and websites at $499.${QUOTE}`, book: "it-support", contact: true },
  },
  {
    id: "matching", service: "device-matching",
    says: ["help me choose a computer", "help me pick a laptop", "looking for a good laptop", "laptop for my son daughter",  "device matching", "what is device matching", "can you buy a laptop for me", "i need a new computer", "which laptop is best for me", "i need a new laptop", "i dont know what laptop to get", "best laptop for seniors", "find me a tablet", "pick a tablet for my mother", "buy a tablet for my dad", "do you sell computers", "what laptop should i buy", "computer for my grandchild school"],
    reply: { text: "We find the right device for your needs and budget, set it up, and protect it from malware. It starts at $199, and the device itself is separate. Buy it through us and it comes with a one-year limited warranty.", link: { label: "Find a device", href: "/my-tech" }, book: "device-matching", contact: true, suggestions: ["What does the warranty cover?"] },
  },
  {
    id: "warranty", service: "device-matching",
    says: ["warranty", "what does the warranty cover", "i dropped my laptop is it covered", "do you replace broken devices", "one year warranty", "what if my new device breaks", "i break the laptop you sold me", "guarantee on device", "how many replacements do i get", "can you replace it twice"],
    reply: { text: "Devices you buy through us have the manufacturer's warranty plus our own one-year limited warranty. Ours replaces the device one time if it is accidentally broken in the first year. Software and virus work costs extra.", link: { label: "Read the warranty", href: "/warranty" }, contact: true },
  },
  {
    id: "domain", service: "web",
    says: ["buy a domain", "domain name", "how do i get a web address", "domain renewal", "register a domain for my business", "is the domain included"],
    reply: { text: "We help you choose, buy, and set up a web address. The first two years of a standard-price domain are included. After that, you pay the yearly renewal.", book: "it-support", contact: true, suggestions: ["Can you build my website?"] },
  },
  {
    id: "website", service: "web",
    says: ["build me a website", "website design", "i need a website for my business", "make a site", "online store", "update my website", "web development"],
    reply: { text: `Yes, we build custom websites. ${PRICE.web}${QUOTE}`, link: { label: "See website work", href: "/services#web" }, book: "web", contact: true },
  },
  {
    id: "business", service: "business-it",
    says: ["business it support", "help for my office", "small business network", "support for my employees", "company email setup", "it for my store", "manage our office computers"],
    reply: { text: `Yes, we help small businesses with email, networks, security, and staff computers. ${PRICE["business-it"]}${QUOTE}`, book: "business-it", contact: true },
  },
  {
    id: "area",
    says: ["where are you located", "do you come to my house", "do you travel to my town", "do you do home visits", "what areas do you serve", "are you near me", "do you service new jersey", "do you come to new york", "what is your address", "can i bring it to you", "drop off my computer", "onsite visit"],
    reply: { text: "We're based in New Jersey and visit homes and offices in the NJ area. A travel fee may apply if you're farther away, and we tell you first. We can also help remotely anywhere.", book: "it-support", contact: true, suggestions: ["How does remote support work?"] },
  },
  {
    id: "remote",
    says: ["how does remote support work", "can you do it remotely", "can you fix it online", "remote help over the internet", "is remote access safe", "do you use teamviewer anydesk zoom", "can you see my screen"],
    reply: { text: "We connect to your device over the internet with Zoom, AnyDesk, or TeamViewer, and only after you say yes. You watch everything we do, and you can end it at any time.", book: "it-support", contact: true },
  },
  {
    id: "book",
    says: ["book an appointment", "make an appointment", "schedule a visit", "how do i book", "i want to book", "i need someone to come", "sign me up", "set a time"],
    reply: { text: "You can book online in three short steps: pick a service, tell us the problem, and choose a time. Or just call or text and we'll book it for you.", book: "it-support", contact: true },
  },
  {
    id: "hours",
    says: ["hours", "when are you open", "when can you come", "are you open today", "can you come today", "same day service", "weekend appointments", "are you open on saturday sunday", "how soon can you come", "is this urgent emergency help"],
    reply: { text: "We work by appointment, and same day is often available. For something urgent, call or text us. Walk-ins cost extra.", book: "it-support", contact: true },
  },
  {
    id: "duration",
    says: ["howlong does it take", "howlong is an appointment", "howlong will the repair take", "when will it be done", "howlong for virus removal"],
    reply: { text: "It depends on the problem, so I can't give you an exact time. Tell us what's wrong by call or text and we'll give you an idea before we start.", book: "it-support", contact: true },
  },
  {
    id: "reschedule",
    says: ["cancel my appointment", "reschedule my appointment", "change my booking", "i can't make my appointment", "move my appointment"],
    reply: { text: "Use the link in your confirmation email to reschedule or cancel, or call or text us and we'll do it for you.", contact: true },
  },
  {
    id: "payment",
    says: ["how do i pay", "do you take credit card", "do you take checks", "do you accept cash", "payment methods", "can i pay later", "do you take zelle cash app", "when do i pay"],
    reply: { text: "You pay at the time of service. We tell you how you can pay when you book. Never send card details through this site or by text.", contact: true },
  },
  {
    id: "notfixed",
    says: ["what if you can't fix it", "money back refund", "do you guarantee your work", "you fixed it but it broke again", "still not working after your visit", "refund policy"],
    reply: { text: "If we can't fully fix it on the first visit, and it isn't something on your side, one follow-up visit has no extra labor cost. Call or text us and we'll sort it out.", link: { label: "Service Agreement", href: "/service-agreement" }, contact: true },
  },
  {
    id: "contact",
    says: ["contact you", "phone number", "talk to a person", "speak to a human", "call me", "email address", "text you", "i want to talk to someone", "real person please", "customer service representative"],
    reply: { text: "Of course. Call or text (862) 423-8875, or email sonoaacsupport@gmail.com.", contact: true },
  },
  {
    id: "privacy",
    says: ["is this private", "do you save my information", "do you track me", "do you track what i do online", "cookies", "privacy policy", "will you look at my files", "do you sell my data", "is this chat recorded"],
    reply: { text: "This chat stays on your device. What you type isn't sent to us or saved. The website doesn't track you, and we only open what we need when we fix a device.", link: { label: "Privacy Policy", href: "/privacy" } },
  },
  {
    id: "bot",
    says: ["are you a robot", "are you a real person", "is this a bot", "am i talking to a human", "who are you", "are you ai chatgpt"],
    reply: { text: "I'm an automated helper, not a person. I find answers written by Sonoaac. To reach a real person, call or text (862) 423-8875.", contact: true },
  },
];

const BUYING = new Set(["buying-a-device", "monitors", "parts-explained"]);
const keywords = new Map(FAQ_SECTIONS.flatMap((s) => s.items).map((i) => [i.a, i.keywords ?? ""]));

/** Extra everyday wording for a few Knowledge Base answers. */
const EXTRA: Record<string, string[]> = {
  "why-is-my-computer-slow": ["my computer is slow", "laptop takes forever to load", "computer running very slowly", "speed up my computer", "my pc is so slow", "takes long to open"],
  "computer-freezes-then-comes-back": ["computer keeps freezing", "screen freezes", "it is frozen", "frozen", "my laptop gets stuck", "computer locks up", "not responding"],
  "slow-wifi-router-or-device": ["my wifi is slow", "internet is slow", "videos keep buffering", "netflix keeps loading"],
  "upgrade-to-windows-11": ["is windows 10 still safe", "windows 10 support ended", "do i have to update windows"],
  "ipad-vs-android-tablet": ["which tablet should i get", "ipad or samsung"],
  "windows-mac-or-chromeos": ["mac or windows", "should i get a chromebook", "are chromebooks good", "macbook or pc"],
  "what-is-microsoft-365": ["price of microsoft office", "do i need office", "price word excel"],
  "how-many-monitors": ["connect two screens", "add a second monitor"],
  "how-long-do-computers-last": ["is my computer too old", "should i replace my computer", "howlong do laptops last", "fix or buy new"],
  "how-much-ram-do-i-need": ["is 8gb enough", "how much memory do i need"],
};

const KB_ENTRIES: Entry[] = ARTICLES.map((a) => {
  const service: ServiceId = BUYING.has(a.topic.slug) ? "device-matching" : "it-support";
  return {
    id: a.slug,
    service,
    says: [a.q, a.nav, ...(EXTRA[a.slug] ?? []), ...(keywords.get(a.body) ? [keywords.get(a.body)!] : [])],
    reply: {
      text: a.short,
      link: { label: "Read the full answer", href: `${KB_PATH}/${a.slug}` },
      book: service,
      contact: true,
      suggestions: a.topic.articles.filter((x) => x !== a).slice(0, 2).map((x) => x.nav),
    },
  };
});

const ENTRIES = [...FIXES, ...ABOUT, ...KB_ENTRIES];

// ── Understanding the words ──────────────────────────────────────────────────

const PHRASES: [RegExp, string][] = [
  [/['’]/g, ""],
  [/\bwi[\s-]?fi\b/g, "wifi"],
  [/\bpop(ping)?[\s-]?ups?\b/g, "popup"],
  [/\bwhat (do|can|does) (you|yall|you guys|you all|sonoaac|this company) (guys )?do( here| for me)?\b/g, "services offer"],
  [/\b(cant|cannot|can not|wont|unable to) (get|go) (on|onto|online|to)( the)?\b/g, " broken wifi "],
  [/\b(how much (is|are|does|do|will|would|to|for)|how much$|what does it cost|costs?|costing|prices|pricing|charges?|fees?|rates?|expensive|cheap|affordable|quote|estimate)\b/g, " price "],
  [/\bhow long\b/g, "howlong"],
  [/\b(wont|will not|doesnt|does not|isnt|is not|cant|cannot|can not|didnt|stopped|stops|not) (turn|power|start|boot|come) ?(on|up)?\b/g, " nostart "],
  [/\b(wont|will not|doesnt|does not|isnt|is not|cant|cannot|can not|didnt|stopped|stops|not) (work|working|connect|connecting|print|printing)\b/g, " broken $2 "],
  [/\bhouse ?calls?\b/g, "house visit"],
  [/\b(shuts?|shutting|turns?|turning|powers?) (off|down)\b|\bwent (black|blank)\b/g, " nostart "],
  [/\bwent (out|down)\b/g, " broken "],
  [/\blog(ging)? ?in\b|\bsign(ing)? ?in\b/g, "login"],
  [/\bback(ing)? ?up\b/g, "backup"],
  [/\bset(ting)? ?up\b/g, "setup"],
  [/\bnew york\b|\bnyc\b/g, "located"],
  [/\bnew jersey\b|\bnj\b/g, "located"],
];

const STOP = new Set("a an and are am at be been by can could do does did for from get got has have hi hello hey how i id if im in is it its ill just me my mine of on or our please should so some that the their them there they this to too u ur us was we were what when which who why will with would you your yours about any also being really very need want like know tell thing things way ok okay thanks thank vs not no make give keep keeps going go put take takes use using lot think guys guy everything one ones which time dont click somebody else getting".split(" "));

/** Different words for the same idea, all mapped to one. */
const SAME: Record<string, string> = {
  pc: "computer", desktop: "computer", laptop: "computer", mac: "computer", macbook: "computer", chromebook: "computer", notebook: "computer", tower: "computer", comp: "computer",
  sluggish: "slow", lag: "slow", laggy: "slow", lagging: "slow", slower: "slow", slowly: "slow", forever: "slow", buffering: "slow", loading: "slow",
  freeze: "freez", freezes: "freez", frozen: "freez", freezing: "freez", hang: "freez", hanging: "freez", stuck: "freez", froze: "freez",
  internet: "wifi", wireless: "wifi", online: "remote", remotely: "remote", memory: "ram", monitor: "screen", display: "screen",
  malware: "virus", spyware: "virus", infected: "virus", infection: "virus", trojan: "virus", ransomware: "virus", adware: "virus",
  hacker: "hacked", hack: "hacked", scammer: "scammed", scam: "scammed", scamming: "scammed",
  print: "printer", printing: "printer", hdd: "drive", ssd: "drive", photo: "file", picture: "file", pic: "file", document: "file", data: "file",
  appointment: "book", schedule: "book", booking: "book", reschedule: "cancel", human: "person", someone: "person", agent: "person", representative: "person",
  located: "area", location: "area", address: "area", near: "area", nearby: "area", town: "area", home: "house",
  outlook: "email", gmail: "email", mail: "email", site: "website", webpage: "website", dropped: "broke", broken: "broke", break: "broke", breaks: "broke", cracked: "crack", repair: "fix", repairs: "fix", fixing: "fix", fixed: "fix",
  company: "business", office: "business", store: "business", buying: "buy", purchase: "buy", bought: "buy", choose: "pick", choosing: "pick", choice: "pick", best: "pick", recommend: "pick",
  gone: "lost", missing: "lost", disappeared: "lost", vanished: "lost", mother: "senior", father: "senior", parents: "senior", grandmother: "senior", grandfather: "senior",
  erase: "wipe", delete: "wipe", deleted: "wipe", erased: "wipe", open: "hours", weekend: "hours", saturday: "hours", sunday: "hours", today: "hours", tomorrow: "hours", tonight: "hours",
  pay: "payment", card: "payment", cash: "payment", robot: "bot", ai: "bot", chatgpt: "bot", automated: "bot", older: "old", grandma: "senior", grandpa: "senior", elderly: "senior", mom: "senior", dad: "senior",
  watch: "track", watching: "track", spy: "track", spying: "track", crashing: "crash", crashed: "crash", spill: "spilled", wet: "spilled", upgrading: "upgrade", update: "upgrade", restarting: "nostart", boot: "nostart", dead: "nostart", restarts: "nostart", tb: "drive", included: "include",
};

const stem = (w: string) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") ? w.slice(0, -1) : w);
const same = (w: string) => SAME[w] ?? SAME[stem(w)] ?? stem(w);

function split(text: string): string[] {
  let t = ` ${text.toLowerCase()} `;
  for (const [from, to] of PHRASES) t = t.replace(from, to);
  return t.split(/[^a-z0-9.]+/).map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w && !STOP.has(w));
}

// Weigh words: rare ones ("printer") say more than common ones ("computer").
const phraseSets = ENTRIES.map((e) => e.says.map((s) => new Set(split(s).map(same))));
const bags = phraseSets.map((sets) => new Set(sets.flatMap((s) => Array.from(s))));
const seenIn = new Map<string, number>();
for (const bag of bags) bag.forEach((w) => seenIn.set(w, (seenIn.get(w) ?? 0) + 1));
const UNKNOWN_WEIGHT = Math.log(1 + ENTRIES.length / 2);
const weight = (w: string) => (seenIn.has(w) ? Math.log(1 + ENTRIES.length / seenIn.get(w)!) : UNKNOWN_WEIGHT);
const vocabulary = Array.from(new Set([...Array.from(seenIn.keys()), ...Object.keys(SAME)]));

/** Typing mistakes between two words, counting a swapped pair as one. Stops caring past 2. */
function mistakes(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

function understand(word: string): string {
  const known = same(word);
  if (seenIn.has(known) || word.length < 5) return known;
  const allowed = word.length >= 8 ? 2 : 1;
  let best = known;
  let bestCost = allowed + 0.1; // a different first letter counts extra, so "teach" never becomes "reach"
  for (const v of vocabulary) {
    if (v.length < 4) continue;
    const cost = mistakes(word, v) + (v[0] === word[0] ? 0 : 0.5);
    if (cost < bestCost) { best = same(v); bestCost = cost; }
  }
  return best;
}

const total = (ws: Iterable<string>) => Array.from(ws).reduce((n, w) => n + weight(w), 0);

function rank(terms: string[]) {
  const asked = new Set(terms);
  const askedWeight = total(asked);
  return ENTRIES.map((entry, i) => {
    const covered = total(Array.from(asked).filter((w) => bags[i].has(w))) / askedWeight;
    const closest = Math.max(...phraseSets[i].map((set) => {
      const shared = total(Array.from(asked).filter((w) => set.has(w)));
      return shared / Math.sqrt(askedWeight * total(set) || 1);
    }));
    return { entry, score: 0.45 * covered + 0.55 * closest };
  }).sort((a, b) => b.score - a.score);
}

// ── Answering ────────────────────────────────────────────────────────────────

/** What the chat remembers, so "how much is that?" makes sense. */
export interface Memory { last?: { id: string; service?: ServiceId } }

export const STARTERS = ["My computer is slow", "I think I have a virus", "My Wi-Fi isn't working", "My printer won't print", "What are your prices?", "Help me choose a computer"];

const SURE = 0.5;
const MAYBE = 0.3;
const nameOf = (e: Entry) => ARTICLES.find((a) => a.slug === e.id)?.nav ?? e.says[0].replace(/^./, (c) => c.toUpperCase()).replace("Howlong", "How long");
const small = (text: string, words: RegExp) => words.test(text) && text.split(/\s+/).length <= 4;

export function answer(message: string, memory: Memory): { replies: Reply[]; memory: Memory } {
  const text = message.trim().toLowerCase().replace(/[’']/g, "");
  const say = (r: Omit<Reply, "sure">, m = memory) => ({ replies: [{ ...r, sure: true }], memory: m });

  if (small(text, /^(hi|hello|hey|good (morning|afternoon|evening)|hiya|yo)\b/)) return say({ text: "Hello! What can I help you with?", suggestions: STARTERS.slice(0, 4) });
  if (small(text, /^(thanks|thank you|thx|ty|great|perfect|awesome|bye|goodbye|got it)\b/)) return say({ text: "You're welcome. Anything else I can help with?" });
  if (small(text, /^(yes|yeah|yep|sure|ok|okay|please)\b/) && memory.last) return say({ text: "Great. Book online, or call or text and we'll set it up for you.", book: memory.last.service ?? "it-support", contact: true });
  if (small(text, /^(no|nope|no thanks|not really)\b/)) return say({ text: "No problem. I'm here if you need anything else." });
  if (/^(are you|is this|am i (talking|chatting|speaking)) .*\b(real|robot|bot|human|person|ai|computer|machine)\b/.test(text)) return finish(ENTRIES.find((e) => e.id === "bot")!);
  if (/\b(can|could|will|would) (you|u) (hack|spy|track)\b/.test(text)) return say({ text: "No. We only work on devices and accounts that belong to you." });
  if (/^how old (are|r) (you|u)\b/.test(text)) return finish(ENTRIES.find((e) => e.id === "bot")!);
  if (memory.last && /\b(tried (that|it|this)|did(nt| not) (work|help)|still (not|slow|broken|wont|doesnt|the same|happening))\b/.test(text) && text.split(/\s+/).length <= 9)
    return say({ text: "Sorry that didn't fix it. The quickest next step is to call or text us, or book a time and we'll take care of it.", book: memory.last.service ?? "it-support", contact: true });

  // Several questions in one message: answer each one we're sure of, up to two.
  const parts = message.split(/[?!.\n]+/).map((p) => split(p).map(understand)).filter((p) => p.length > 0);
  if (parts.length > 1) {
    const found: Entry[] = [];
    for (const p of parts) {
      const top = rank(p)[0];
      if (top.score >= SURE && !found.includes(top.entry)) found.push(top.entry);
    }
    if (found.length > 1) {
      const two = found.slice(0, 2);
      return {
        replies: two.map((e, i) => ({ ...e.reply, ...(i === 0 ? { book: undefined, contact: false, suggestions: undefined } : {}), sure: true })),
        memory: { last: { id: two[0].id, service: two[0].service } },
      };
    }
  }

  const terms = split(message).map(understand);
  if (terms.every((t) => t === "computer")) terms.length = 0; // "something with my computer" says nothing yet
  if (terms.length === 0) return say({ text: "Tell me a little more. For example: \"my computer is slow\" or \"my printer won't print\".", suggestions: STARTERS.slice(0, 3) });

  // "How much?" about whatever we were just discussing, or about a service named in the same breath.
  if (terms.includes("price")) {
    const rest = terms.filter((t) => t !== "price" && t !== "fix");
    const talkingAbout = memory.last?.service;
    if (rest.length === 0 && talkingAbout) return { replies: [{ text: PRICE[talkingAbout] + QUOTE, book: talkingAbout, contact: true, sure: true }], memory };
    const about = rest.length ? rank(rest)[0] : undefined;
    const direct = rank(terms)[0];
    if (direct.score >= 0.75 || (direct.score >= SURE && direct.entry.reply.link?.href.startsWith(KB_PATH))) return finish(direct.entry);
    if (about && about.score >= SURE && about.entry.reply.text.includes("$")) return finish(about.entry);
    const service = about && about.score >= SURE ? about.entry.service : undefined;
    if (service) return { replies: [{ text: PRICE[service] + QUOTE, book: service, contact: true, sure: true }], memory: { last: { id: "price", service } } };
    if (rest.every((t) => seenIn.has(t))) return finish(ENTRIES.find((e) => e.id === "price")!);
  }

  const ranked = rank(terms);
  // "Can you fix my car": knowing only the word "fix" is not understanding the question.
  const vague = new Set(["fix", "price", "broke"]);
  const known = terms.filter((t) => seenIn.has(t));
  const guessing = known.length < terms.length && known.every((t) => vague.has(t));
  const clearWinner = ranked[0].score >= 0.42 && ranked[0].score - ranked[1].score >= 0.08;
  if ((ranked[0].score >= SURE || clearWinner) && !guessing) return finish(ranked[0].entry);

  const close = ranked.filter((r) => r.score >= MAYBE).slice(0, 3);
  return {
    replies: [{
      text: close.length ? "I'm not sure I understood. Did you mean one of these? You can also ask us directly." : "I don't have an answer for that, but we may still be able to help. Call or text us and ask.",
      suggestions: close.map((r) => nameOf(r.entry)),
      contact: true,
      sure: false,
    }],
    memory,
  };

  function finish(entry: Entry) {
    return { replies: [{ ...entry.reply, sure: true }], memory: { last: { id: entry.id, service: entry.service } } };
  }
}

/** For tests: which answer a message would get. */
export const matchId = (message: string) => {
  const r = rank(split(message).map(understand));
  return { id: r[0].entry.id, score: r[0].score, next: r[1].entry.id, nextScore: r[1].score };
};
