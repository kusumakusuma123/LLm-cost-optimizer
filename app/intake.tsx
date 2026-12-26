"use client";

import { useState } from "react";
import type { IntakeLine } from "@/lib/intake";

const FALLBACK = "AI intake is unavailable. Please fill the form manually.";

export default function Intake({ onLines }: { onLines: (lines: IntakeLine[]) => void }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: AbortSignal.timeout(15_000),
      });
      const data = await res.json();
      if (res.ok) onLines(data.lines);
      else setError(data.error ?? FALLBACK);
    } catch {
      setError(FALLBACK);
    }
    setBusy(false);
  }

  return (
    <div className="space-y-2">
      <label className="block font-semibold">
        Describe your workload in your own words
        <textarea
          className="mt-1 w-full rounded border bg-background p-2 font-normal" rows={4} maxLength={2000}
          placeholder="We run a support bot, about 40k chats a month, with a long system prompt."
          value={text} onChange={(e) => setText(e.target.value)}
        />
      </label>
      <button type="button" className="rounded border px-4 py-2" disabled={busy || !text.trim()} onClick={submit}>
        {busy ? "Reading…" : "Fill the form"}
      </button>
      <p role="alert">{error}</p>
    </div>
  );
}
