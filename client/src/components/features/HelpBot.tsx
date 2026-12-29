import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { MessageCircle, X } from "lucide-react";
import { onAskHelp } from "@/lib/ask-help";
import type { Memory, Reply } from "@/lib/kb/assistant";

/**
 * The help chat. Answers come from lib/kb/assistant.ts, in the visitor's browser.
 * Nothing typed is sent or saved. Text and buttons are large on purpose: many visitors are older.
 */
type Line = { from: "visitor"; text: string } | { from: "helper"; reply: Reply };
type Brain = typeof import("@/lib/kb/assistant");

const PHONE = "+18624238875";

export default function HelpBot() {
  const [open, setOpen] = useState(false);
  const [brain, setBrain] = useState<Brain | null>(null);
  const [failed, setFailed] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState("");
  const memory = useRef<Memory>({});
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const newest = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Opening the keyboard straight away would hide the suggestions on a phone.
    if (window.matchMedia("(min-width: 641px)").matches) input.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Show the newest question at the top, so a long answer is read from its start.
  useEffect(() => { newest.current?.scrollIntoView({ block: "start" }); }, [lines]);

  // Questions tapped elsewhere, such as the big home page buttons.
  useEffect(() => onAskHelp((question) => { openChat(); setWaiting(question); }));
  useEffect(() => {
    if (!brain || !waiting) return;
    ask(waiting);
    setWaiting("");
  }, [brain, waiting]);

  function openChat() {
    setOpen(true);
    if (!brain) {
      setFailed(false);
      import("@/lib/kb/assistant").then(setBrain, () => setFailed(true));
    }
  }
  function close() {
    setOpen(false);
    opener.current?.focus();
  }
  function ask(text: string) {
    if (!brain || !text.trim()) return;
    const result = brain.answer(text, memory.current);
    memory.current = result.memory;
    setLines((l) => [...l, { from: "visitor", text: text.trim() }, ...result.replies.map((reply) => ({ from: "helper" as const, reply }))]);
    setDraft("");
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    ask(draft);
  }
  function startOver() {
    setLines([]);
    memory.current = {};
    input.current?.focus();
  }

  const lastQuestion = lines.map((l) => l.from).lastIndexOf("visitor");
  const choices = (items: string[]) => (
    <div className="help-choices">
      {items.map((s) => <button key={s} type="button" className="help-choice" onClick={() => ask(s)}>{s}</button>)}
    </div>
  );

  return (
    <div className="help">
      {!open && (
        <button ref={opener} type="button" className="help-open" onClick={openChat}>
          <MessageCircle size={24} aria-hidden="true" /> Help
        </button>
      )}
      {!open && (
        <nav className="help-bar" aria-label="Quick contact">
          <a href={`tel:${PHONE}`}>Call</a>
          <a href={`sms:${PHONE}`}>Text</a>
          <button type="button" onClick={openChat}>Help</button>
          <Link href="/book">Book</Link>
        </nav>
      )}

      {open && (
        <div role="dialog" aria-label="Help chat" className="help-panel">
          <div className="help-head">
            <strong>Sonoaac Help</strong>
            <div className="flex gap-1">
              {lines.length > 0 && <button type="button" onClick={startOver}>Start over</button>}
              <button type="button" onClick={close}><X size={20} aria-hidden="true" /> Close</button>
            </div>
          </div>

          <div className="help-body" role="log" aria-live="polite">
            <p>Hello! I'm an automated helper, not a person. Type your question, or tap one below.</p>
            {failed && <p>The chat couldn't load. Please call or text (862) 423-8875.</p>}
            {lines.length === 0 && !waiting && brain && choices(brain.STARTERS)}
            {lines.map((line, i) =>
              line.from === "visitor" ? (
                <div key={i} ref={i === lastQuestion ? newest : undefined} className="help-visitor"><span className="sr-only">You asked: </span>{line.text}</div>
              ) : (
                <div key={i} className="help-reply">
                  <p>{line.reply.text}</p>
                  {line.reply.link && <Link href={line.reply.link.href} className="help-link" onClick={close}>{line.reply.link.label}</Link>}
                  {(line.reply.book || line.reply.contact) && (
                    <div className="help-actions">
                      {line.reply.book && <Link href={`/book?service=${line.reply.book}`} className="help-book" onClick={close}>Book</Link>}
                      {line.reply.contact && <a href={`tel:${PHONE}`}>Call</a>}
                      {line.reply.contact && <a href={`sms:${PHONE}`}>Text</a>}
                    </div>
                  )}
                  {i === lines.length - 1 && !!line.reply.suggestions?.length && choices(line.reply.suggestions)}
                </div>
              ),
            )}
          </div>

          <form className="help-form" onSubmit={submit}>
            <label htmlFor="help-question">Type your question</label>
            <div>
              <input id="help-question" ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={300} autoComplete="off" enterKeyHint="send" />
              <button type="submit" disabled={!brain}>Ask</button>
            </div>
            <small>This chat stays on your device. Please don't type passwords or card numbers.</small>
          </form>
        </div>
      )}
    </div>
  );
}
