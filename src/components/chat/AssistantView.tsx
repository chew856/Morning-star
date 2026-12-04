"use client";

import { useSearchParams } from "next/navigation";
import { ChatPanel } from "./ChatPanel";

/** Full-page chat. Supports /assistant?q=... to ask a question straight away. */
export function AssistantView() {
  const q = useSearchParams().get("q")?.slice(0, 1000) ?? undefined;
  return (
    <div className="flex min-h-[32rem] flex-col">
      <ChatPanel variant="page" initialQuestion={q} />
    </div>
  );
}
