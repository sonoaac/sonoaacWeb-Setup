import { useEffect } from "react";

export const SITE_URL = "https://www.sonoaac.com";
export const SITE_NAME = "Sonoaac Web Services";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

/** Every public page outside the Knowledge Base. Also used to build the sitemap. */
export const PAGES = {
  home: { title: "IT support in New Jersey", description: "Friendly computer help in New Jersey, on site or remote. Virus removal, resets, backups, Wi-Fi, and printers from $99.", path: "/" },
  services: { title: "IT support and web services", description: "Virus checks and removal, device resets, backups with the hard drive included, Wi-Fi, printers, domains, business IT, and websites.", path: "/services" },
  myTech: { title: "Device Matching", description: "We match you with the right computer or tablet, set it up, and protect it from malware. From $199.", path: "/my-tech" },
  book: { title: "Book an appointment", description: "Pick a service and a time. Remote or on site in the New Jersey area.", path: "/book" },
  contact: { title: "Contact us", description: "Call or text (862) 423-8875, or send a message.", path: "/contact" },
  agreement: { title: "Service Agreement", description: "The terms for Sonoaac IT support, device, and web services.", path: "/service-agreement" },
  warranty: { title: "One-Year Limited Warranty", description: "Devices bought through Sonoaac are replaced one time if they are accidentally broken in the first year.", path: "/warranty" },
  privacy: { title: "Privacy Policy", description: "No tracking, no ads, and no cookies of our own. What we receive when you contact us, and how to have it deleted.", path: "/privacy" },
} satisfies Record<string, PageMeta>;

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Browser tab title, Google description and canonical address for one page. */
export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
    setTag('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }), "content", description);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", SITE_URL + path);
  }, [title, description, path]);
}
