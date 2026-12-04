"use client";

/**
 * One shared conversation for the floating chat panel and the /assistant page,
 * kept in sessionStorage so it survives page navigation within the visit.
 */
import { useSyncExternalStore } from "react";
import type { ChatReply } from "@/lib/assistant/types";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  forms?: ChatReply["forms"];
  kind?: ChatReply["kind"];
  mode?: ChatReply["mode"];
}

export interface ChatState {
  messages: ChatMessage[];
  pending: boolean;
  error: string | null;
}

const KEY = "nfl-chat-v1";
const EMPTY: ChatState = { messages: [], pending: false, error: null };
let state: ChatState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) state = { ...EMPTY, messages: JSON.parse(saved) as ChatMessage[] };
  } catch {
    /* ignore corrupt storage */
  }
}

function set(next: Partial<ChatState>) {
  state = { ...state, ...next };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state.messages));
  } catch {
    /* storage may be unavailable (private mode) */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useChat() {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => EMPTY,
  );
  return { ...snapshot, send, retry, reset };
}

const uid = () => Math.random().toString(36).slice(2, 10);

async function request(messages: ChatMessage[]) {
  set({ pending: true, error: null });
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: messages.map(({ role, content }) => ({ role, content })) }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    const reply = data as ChatReply;
    set({
      pending: false,
      messages: [
        ...state.messages,
        { id: uid(), role: "assistant", content: reply.reply, forms: reply.forms, kind: reply.kind, mode: reply.mode },
      ],
    });
  } catch (err) {
    set({
      pending: false,
      error:
        err instanceof TypeError
          ? "You appear to be offline. Check your connection and try again."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
    });
  }
}

export function send(text: string) {
  const content = text.trim().slice(0, 1000);
  if (!content || state.pending) return;
  const messages = [...state.messages, { id: uid(), role: "user" as const, content }];
  set({ messages });
  void request(messages);
}

export function retry() {
  if (state.pending || !state.messages.length) return;
  void request(state.messages);
}

export function reset() {
  set({ messages: [], pending: false, error: null });
}
