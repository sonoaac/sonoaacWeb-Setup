const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

export const CALENDLY_EVENT_URL = "https://calendly.com/sonoaac/30min";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget(options: {
        url: string;
        parentElement: HTMLElement;
      }): void;
    };
  }
}

let loading: Promise<void> | null = null;

/** Loads Calendly's embed script once. Rejects if it is blocked or offline. */
export function loadCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        loading = null;
        reject(new Error("Calendly failed to load"));
      };
      document.body.appendChild(script);
    });
  }
  return loading;
}
