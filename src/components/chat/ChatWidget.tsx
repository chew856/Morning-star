"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChatCircleTextIcon, XIcon, ArrowsOutSimpleIcon } from "@phosphor-icons/react";
import { ChatPanel } from "./ChatPanel";

/** Floating "Ask for a form" button that opens the chat panel on every page. */
export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Close when navigating to another page.
  useEffect(() => setOpen(false), [pathname]);

  // The assistant page already shows the full chat.
  if (pathname.startsWith("/assistant")) return null;

  return (
    <>
      {open && (
        <div
          ref={panelRef}
          id="chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="chat-panel-title"
          className="fixed inset-x-0 bottom-0 z-40 flex h-[85dvh] flex-col border-t border-ink bg-paper shadow-[0_-12px_40px_-12px_rgba(29,42,40,0.35)] sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[min(42rem,calc(100dvh-8rem))] sm:w-[26rem] sm:rounded-[6px] sm:border"
        >
          <div className="flex items-center justify-between gap-2 border-b border-rule bg-gold-tint/70 px-4 py-2.5 sm:rounded-t-[6px]">
            <h2 id="chat-panel-title" className="font-display text-base font-medium">
              Find a form
            </h2>
            <div className="flex items-center">
              <Link
                href="/assistant"
                className="flex min-h-11 min-w-11 items-center justify-center text-ink-soft hover:text-ink"
                aria-label="Open the assistant in a full page"
                title="Open full page"
              >
                <ArrowsOutSimpleIcon size={20} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className="flex min-h-11 min-w-11 items-center justify-center text-ink-soft hover:text-ink"
                aria-label="Close the assistant"
              >
                <XIcon size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-1">
            <ChatPanel variant="panel" inputRef={inputRef} />
          </div>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className={`on-dark fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full border-2 border-sheet bg-plum px-5 py-3 font-semibold text-sheet shadow-[0_6px_20px_-6px_rgba(29,42,40,0.55)] hover:bg-plum-dark sm:right-6 sm:bottom-6 ${
          open ? "hidden sm:inline-flex" : "inline-flex"
        }`}
      >
        {open ? <XIcon size={20} aria-hidden="true" /> : <ChatCircleTextIcon size={22} weight="fill" aria-hidden="true" />}
        {open ? "Close" : "Ask for a form"}
      </button>
    </>
  );
}
