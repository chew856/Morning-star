"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowCounterClockwiseIcon, PaperPlaneRightIcon } from "@phosphor-icons/react";
import { FormCard } from "@/components/FormCard";
import { useChat } from "./store";

const EXAMPLES = [
  "I'm running a kids' soccer day and need parents to sign off on injuries and photos.",
  "Volunteers are coming to help at our event this weekend",
  "How do I track the money we got from a foundation?",
];

/**
 * The chat conversation UI. Used inside the floating panel (`variant="panel"`)
 * and on the /assistant page (`variant="page"`).
 */
export function ChatPanel({
  variant,
  initialQuestion,
  inputRef: externalInputRef,
}: {
  variant: "panel" | "page";
  initialQuestion?: string;
  inputRef?: React.RefObject<HTMLTextAreaElement | null>;
}) {
  const { messages, pending, error, send, retry, reset } = useChat();
  const [draft, setDraft] = useState("");
  const internalRef = useRef<HTMLTextAreaElement>(null);
  const inputRef = externalInputRef ?? internalRef;
  const endRef = useRef<HTMLDivElement>(null);
  const askedInitial = useRef(false);

  useEffect(() => {
    if (initialQuestion && !askedInitial.current) {
      askedInitial.current = true;
      send(initialQuestion);
      // Don't ask again if the visitor reloads the page.
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [initialQuestion, send]);

  const lastReplyRef = useRef<HTMLDivElement>(null);
  const last = messages.at(-1);
  useEffect(() => {
    const smooth = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    // A new answer: show it from the top so the reply is read before the cards.
    if (last?.role === "assistant" && !pending) lastReplyRef.current?.scrollIntoView({ block: "start", behavior: smooth });
    else endRef.current?.scrollIntoView({ block: "end", behavior: smooth });
  }, [last?.id, last?.role, pending, error]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!draft.trim() || pending) return;
    send(draft);
    setDraft("");
  };

  const compact = variant === "panel";
  const headingLevel = variant === "page" ? 3 : 4;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className={`flex-1 space-y-5 overflow-y-auto ${compact ? "px-4 py-4" : "py-2"}`}
        aria-live="polite"
        aria-busy={pending}
        aria-label="Conversation"
        role="log"
      >
        {/* Introduction (not part of the conversation sent to the server) */}
        <div className="max-w-[46rem]">
          <p className={compact ? "text-[0.95rem]" : "text-lg"}>
            Describe what you&apos;re working on and I&apos;ll point you to the right forms in the library.
          </p>
          {messages.length === 0 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-ink-soft">For example:</p>
              <ul className="mt-2 space-y-2">
                {EXAMPLES.map((ex) => (
                  <li key={ex}>
                    <button
                      type="button"
                      onClick={() => send(ex)}
                      disabled={pending}
                      className="w-full rounded-[4px] border border-rule-strong bg-sheet px-3 py-2.5 text-left text-sm hover:border-plum hover:bg-plum-tint"
                    >
                      {ex}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <p className="on-dark max-w-[85%] whitespace-pre-wrap rounded-[10px_10px_2px_10px] bg-plum px-4 py-2.5 text-sheet">
                <span className="sr-only">You said: </span>
                {m.content}
              </p>
            </div>
          ) : (
            <div key={m.id} ref={m.id === last?.id ? lastReplyRef : undefined} className="scroll-mt-3 space-y-4">
              <p className="max-w-[46rem] rounded-[10px_10px_10px_2px] border border-rule bg-sheet px-4 py-2.5">
                <span className="sr-only">Assistant: </span>
                {m.content}
              </p>
              {m.forms && m.forms.length > 0 && (
                <ul className={`grid gap-x-4 gap-y-6 ${compact ? "" : "sm:grid-cols-2 xl:grid-cols-3"}`} aria-label="Suggested forms">
                  {m.forms.map((f) => (
                    <li key={f.slug}>
                      <FormCard form={f} compact headingLevel={headingLevel} />
                    </li>
                  ))}
                </ul>
              )}
              {m.kind === "no_match" && (
                <p className="text-sm">
                  <Link href="/" className="font-semibold text-plum underline underline-offset-4">
                    Browse every form by category
                  </Link>
                </p>
              )}
              {m.mode === "keyword" && (
                <p className="text-xs text-ink-soft">Matched by keyword search.</p>
              )}
            </div>
          ),
        )}

        {pending && (
          <div className="space-y-3" aria-label="Finding forms">
            <p className="text-sm text-ink-soft">Looking through the library…</p>
            <div className="h-24 max-w-sm animate-pulse rounded-[4px] border border-rule bg-sheet" />
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-[4px] border border-ink bg-gold-tint/60 px-4 py-3 text-sm">
            <p>{error}</p>
            <div className="mt-2 flex flex-wrap gap-4">
              <button type="button" onClick={retry} className="min-h-10 font-semibold text-plum underline underline-offset-4">
                Try again
              </button>
              <Link href="/" className="inline-flex min-h-10 items-center font-semibold text-plum underline underline-offset-4">
                Search the library instead
              </Link>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={submit} className={`border-t border-rule ${compact ? "px-4 pb-4 pt-3" : "pt-4"}`}>
        <label htmlFor={`chat-input-${variant}`} className="sr-only">
          Describe the form you need
        </label>
        <div className="flex items-end gap-2">
          <textarea
            id={`chat-input-${variant}`}
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            rows={compact ? 2 : 3}
            maxLength={1000}
            placeholder="e.g. We need parents to sign off before a field trip"
            className="min-h-12 w-full resize-none rounded-[4px] border-2 border-ink bg-sheet px-3 py-2 text-[0.98rem] placeholder:text-ink-soft/80 focus:outline-3 focus:outline-offset-2 focus:outline-plum"
          />
          <button
            type="submit"
            disabled={pending || !draft.trim()}
            className="on-dark flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-plum px-3 font-semibold text-sheet hover:bg-plum-dark disabled:cursor-not-allowed disabled:bg-rule-strong"
          >
            <PaperPlaneRightIcon size={20} weight="fill" aria-hidden="true" />
            <span className={compact ? "sr-only" : ""}>Send</span>
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-soft">
          <p>Finds templates only. Not legal advice.</p>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                reset();
                inputRef.current?.focus();
              }}
              className="inline-flex min-h-9 items-center gap-1 font-semibold text-plum hover:underline"
            >
              <ArrowCounterClockwiseIcon size={14} aria-hidden="true" /> Start over
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
