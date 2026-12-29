import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useParams, useSearch } from "wouter";
import { ARTICLES, COMMON, COMPARE_PATH, KB_PATH, TOPICS, searchKb, type Article, type Topic } from "@/lib/kb";
import { usePageMeta } from "@/lib/page-meta";

export default function KnowledgeBase() {
  const { slug } = useParams<{ slug?: string }>();
  if (!slug) return <HelpDesk />;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (article) return <ArticlePage key={slug} article={article} />;
  const topic = TOPICS.find((t) => t.slug === slug);
  if (topic) return <TopicPage topic={topic} />;
  return <HelpDesk missing />;
}

// ── Front page ───────────────────────────────────────────────────────────────

function HelpDesk({ missing = false }: { missing?: boolean }) {
  usePageMeta({
    title: "Help & Answers: computer and Wi-Fi help",
    description: "Plain answers about slow computers, Wi-Fi, buying a laptop, monitors, and Microsoft 365.",
    path: KB_PATH,
  });
  const urlQuery = new URLSearchParams(useSearch()).get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  useEffect(() => setQuery(urlQuery), [urlQuery]);
  const results = searchKb(query);
  const searching = query.trim().length > 0;

  return (
    <div className="kb bg-white text-black">
      <section className="kb-hero">
        <div className="kb-wrap py-12 md:py-20">
          <h1 className="text-4xl md:text-6xl mb-7">What can we help with?</h1>
          {missing && <p className="mb-5 text-lg">We couldn't find that page. Try a search or pick a topic below.</p>}
          <SearchBox value={query} onChange={setQuery} placeholder="Try: slow wifi, printer" big />
          <p className="flex flex-wrap gap-x-6 gap-y-2 mt-5">
            {["Slow computer", "Slow Wi-Fi", "Which laptop to buy"].map((s) => (
              <button key={s} type="button" className="kb-link" onClick={() => setQuery(s)}>{s}</button>
            ))}
          </p>
        </div>
      </section>

      <div className="kb-wrap py-12 md:py-16">
        <p className="sr-only" role="status">
          {searching ? `${results.length} results for ${query}` : ""}
        </p>
        {searching ? (
          <Results query={query} results={results} onClear={() => setQuery("")} />
        ) : (
          <div className="grid gap-14 lg:grid-cols-[5fr_4fr] lg:gap-16">
            <section>
              <h2 className="text-2xl md:text-3xl mb-5">Browse by topic</h2>
              <div className="grid sm:grid-cols-2 gap-x-10">
                {TOPICS.map((t) => (
                  <Link key={t.slug} href={`${KB_PATH}/${t.slug}`} className="kb-topic">
                    <h3 className="text-xl mb-1">{t.name}</h3>
                    <p>{t.blurb}</p>
                    <p>{t.articles.length} answers</p>
                  </Link>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-2xl md:text-3xl mb-3">Common questions</h2>
              <ArticleLinks articles={COMMON} />
              <Link href={COMPARE_PATH} className="kb-topic mt-10">
                <h3 className="text-xl mb-1">Compare devices</h3>
                <p>Laptops, tablets, and printers, side by side.</p>
              </Link>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

function SearchBox({ value, onChange, placeholder, big = false }: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  big?: boolean;
}) {
  const [, navigate] = useLocation();
  const input = useRef<HTMLInputElement>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    input.current?.blur();
    navigate(`${KB_PATH}?q=${encodeURIComponent(q)}`);
  };
  return (
    <form onSubmit={submit} role="search" className={big ? "kb-search kb-search-big" : "kb-search"}>
      <input
        ref={input}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search help and answers"
      />
      {big && <button type="submit">Search</button>}
    </form>
  );
}

function Results({ query, results, onClear }: { query: string; results: ReturnType<typeof searchKb>; onClear: () => void }) {
  return (
    <section className="max-w-3xl">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <h2 className="text-2xl md:text-3xl">
          {results.length ? `Results for “${query.trim()}”` : `Nothing found for “${query.trim()}”`}
        </h2>
        <button type="button" className="kb-link" onClick={onClear}>Back to topics</button>
      </div>
      {results.length > 0 ? (
        <ul>
          {results.map((r) => (
            <li key={r.title} className="kb-result">
              <Link href={r.href}>
                <span className="kb-muted">{r.label}</span>
                <h3 className="text-xl my-1">{r.title}</h3>
                <p className="kb-muted">{r.detail}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-lg mb-6">Try fewer words, or ask us.</p>
      )}
      <BookBlock />
    </section>
  );
}

// ── Topic and answer pages ───────────────────────────────────────────────────

function TopicPage({ topic }: { topic: Topic }) {
  usePageMeta({
    title: topic.name,
    description: `${topic.blurb}. ${topic.articles.length} plain answers from Sonoaac.`,
    path: `${KB_PATH}/${topic.slug}`,
  });
  return (
    <div className="kb kb-wrap kb-page bg-white text-black">
      <Sidebar topic={topic} />
      <div className="min-w-0">
        <Crumbs last={topic.name} />
        <h1 className="text-3xl md:text-5xl mt-3 mb-6">{topic.name}</h1>
        <ul>
          {topic.articles.map((a) => (
            <li key={a.slug} className="kb-result">
              <Link href={`${KB_PATH}/${a.slug}`}>
                <h2 className="text-xl mb-1">{a.q}</h2>
                <p className="kb-muted">{a.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <aside><BookBlock /></aside>
    </div>
  );
}

function ArticlePage({ article }: { article: Article }) {
  usePageMeta({ title: article.q, description: article.short, path: `${KB_PATH}/${article.slug}` });
  const body = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const found = Array.from(body.current?.querySelectorAll("h2") ?? []).map((h, i) => {
      h.id = `part-${i + 1}`;
      return { id: h.id, text: h.textContent ?? "" };
    });
    setHeadings(found);
  }, []);

  const others = article.topic.articles.filter((a) => a !== article);
  return (
    <div className="kb kb-wrap kb-page bg-white text-black">
      <Sidebar topic={article.topic} current={article} />
      <article className="min-w-0">
        <Crumbs topic={article.topic} />
        <h1 className="text-3xl md:text-5xl mt-3 mb-6">{article.q}</h1>
        <p className="kb-short"><strong>Short answer:</strong> {article.short}</p>
        <div ref={body} className="kb-article">{article.body}</div>
        {article.dated && (
          <p className="kb-muted mt-8">
            The models and prices on this page are from 2025. Newer ones may be out, so ask us before you buy.
          </p>
        )}
        <section className="mt-14 lg:hidden">
          <h2 className="text-2xl mb-2">More on this topic</h2>
          <ArticleLinks articles={others} />
        </section>
      </article>
      <aside>
        {headings.length > 1 && (
          <nav aria-label="On this page" className="kb-toc">
            <p className="font-bold text-lg mb-1">On this page</p>
            {headings.map((h) => <a key={h.id} href={`#${h.id}`}>{h.text}</a>)}
          </nav>
        )}
        <BookBlock />
      </aside>
    </div>
  );
}

function Sidebar({ topic, current }: { topic: Topic; current?: Article }) {
  const [query, setQuery] = useState("");
  return (
    <div className="kb-side">
      <SearchBox value={query} onChange={setQuery} placeholder="Search help" />
      <nav aria-label="Topics" className="hidden lg:block mt-5">
        {TOPICS.map((t) =>
          t === topic ? (
            <div key={t.slug} className="kb-side-on">
              <Link href={`${KB_PATH}/${t.slug}`} className="kb-side-topic">{t.name}</Link>
              {t.articles.map((a) => (
                <Link key={a.slug} href={`${KB_PATH}/${a.slug}`} className="kb-side-item" aria-current={a === current ? "page" : undefined}>
                  {a.nav}
                </Link>
              ))}
            </div>
          ) : (
            <Link key={t.slug} href={`${KB_PATH}/${t.slug}`} className="kb-side-topic">{t.name}</Link>
          )
        )}
        <Link href={COMPARE_PATH} className="kb-side-topic">Compare devices</Link>
      </nav>
    </div>
  );
}

function Crumbs({ topic, last }: { topic?: Topic; last?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="kb-crumbs">
      <Link href={KB_PATH}>Help &amp; Answers</Link>
      {" / "}
      {topic ? <Link href={`${KB_PATH}/${topic.slug}`}>{topic.name}</Link> : last}
    </nav>
  );
}

function ArticleLinks({ articles }: { articles: Article[] }) {
  return (
    <ul>
      {articles.map((a) => (
        <li key={a.slug}>
          <Link href={`${KB_PATH}/${a.slug}`} className="kb-row">
            {a.q}<span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function BookBlock() {
  return (
    <div className="kb-book">
      <p className="font-bold text-lg">Want us to fix it?</p>
      <p className="kb-muted mb-4">IT Support starts at $99, remote or on site.</p>
      <Link href="/book?service=it-support" className="btn-primary inline-block">Book Now</Link>
    </div>
  );
}
