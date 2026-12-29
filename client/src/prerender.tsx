/** Build step only (see script/prerender.ts): makes the plain HTML Google reads for each page. */
import { renderToStaticMarkup } from "react-dom/server";
import { Route, Router, Switch } from "wouter";
import KnowledgeBase from "@/pages/KnowledgeBase";
import CompareDevices from "@/pages/CompareDevices";
import Warranty from "@/pages/Warranty";
import Privacy from "@/pages/Privacy";
import { ARTICLES, COMPARE_PATH, KB_PATH, TOPICS } from "@/lib/kb";
import { PAGES, SITE_NAME, SITE_URL, type PageMeta } from "@/lib/page-meta";

export { SITE_NAME, SITE_URL };

export interface PrerenderedPage extends PageMeta {
  /** Empty for pages that only get their own title and description. */
  html: string;
  crumbs: { name: string; path: string }[];
}

function render(path: string) {
  return renderToStaticMarkup(
    <Router ssrPath={path}>
      <div className="min-h-screen bg-black">
        <div className="h-10 md:h-[88px]" />
        <main>
          <Switch>
            <Route path="/warranty" component={Warranty} />
            <Route path="/privacy" component={Privacy} />
            <Route path={COMPARE_PATH} component={CompareDevices} />
            <Route path={KB_PATH} component={KnowledgeBase} />
            <Route path={`${KB_PATH}/:slug`} component={KnowledgeBase} />
          </Switch>
        </main>
      </div>
    </Router>,
  );
}

const kb = { name: "Help & Answers", path: KB_PATH };

export const pages: PrerenderedPage[] = [
  ...Object.values(PAGES).map((p) => ({ ...p, html: p === PAGES.privacy || p === PAGES.warranty ? render(p.path) : "", crumbs: [] })),
  { title: "Help & Answers: computer and Wi-Fi help", description: "Plain answers about slow computers, Wi-Fi, buying a laptop, monitors, and Microsoft 365.", path: KB_PATH, html: render(KB_PATH), crumbs: [] },
  { title: "Compare laptops, tablets, and printers", description: "Pick any two laptops, tablets, or printers and see their specs, pros, and cons side by side.", path: COMPARE_PATH, html: render(COMPARE_PATH), crumbs: [kb, { name: "Compare devices", path: COMPARE_PATH }] },
  ...TOPICS.map((t) => {
    const path = `${KB_PATH}/${t.slug}`;
    return { title: t.name, description: `${t.blurb}. ${t.articles.length} plain answers from Sonoaac.`, path, html: render(path), crumbs: [kb, { name: t.name, path }] };
  }),
  ...ARTICLES.map((a) => {
    const path = `${KB_PATH}/${a.slug}`;
    return { title: a.q, description: a.short, path, html: render(path), crumbs: [kb, { name: a.topic.name, path: `${KB_PATH}/${a.topic.slug}` }, { name: a.q, path }] };
  }),
];
