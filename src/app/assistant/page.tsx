import type { Metadata } from "next";
import { AssistantView } from "@/components/chat/AssistantView";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Ask the assistant",
  description: "Describe what you need in plain language and get the right nonprofit form templates back immediately.",
};

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8">
      <h1 className="text-4xl font-semibold">Ask the assistant</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">
        Tell it about your situation in your own words. It searches only this library and shows the forms with download
        buttons. It can&apos;t give legal advice.
      </p>
      <div className="mt-8 rounded-[6px] border border-rule-strong bg-paper p-4 sm:p-6">
        <Suspense>
          <AssistantView />
        </Suspense>
      </div>
    </div>
  );
}
