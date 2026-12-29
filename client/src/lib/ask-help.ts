const EVENT = "sonoaac:help";

/** Opens the help chat from anywhere on the site, with a question already asked. */
export const askHelp = (question = "") => window.dispatchEvent(new CustomEvent(EVENT, { detail: question }));

export function onAskHelp(run: (question: string) => void) {
  const listener = (e: Event) => run((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
