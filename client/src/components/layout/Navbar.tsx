import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";

/** Plain names, always visible, no hover menus: many visitors are older. Keep names and order steady. */
const LINKS = [
  { name: "Home", path: "/" },
  { name: "Services & Prices", path: "/services" },
  { name: "Find a Device", path: "/my-tech" },
  { name: "Help & Answers", path: "/knowledge-base" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isHere = (path: string) => location === path || (path !== "/" && location.startsWith(`${path}/`));
  const links = LINKS.map((l) => (
    <Link key={l.path} href={l.path} aria-current={isHere(l.path) ? "page" : undefined} onClick={() => setOpen(false)}>{l.name}</Link>
  ));

  return (
    <div className="site-nav">
      <div className="site-nav-top">
        <Link href="/" className="site-nav-logo"><img src="/images/sonoaaclogos.png" alt="" />Sonoaac</Link>
        <div className="site-nav-contact">
          <a href="tel:+18624238875">Call or text (862) 423-8875</a>
          <Link href="/book" className="site-nav-book">Book</Link>
        </div>
        <button ref={menuButton} type="button" className="site-nav-menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav className="site-nav-links" aria-label="Main">{links}</nav>
      {open && <nav id="site-menu" className="site-nav-drawer" aria-label="Main">{links}</nav>}
    </div>
  );
}
