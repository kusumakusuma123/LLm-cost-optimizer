"use client";

import { useEffect, useState } from "react";
import { optimise, type Line, type Quality, type Task } from "@/lib/engine";
import { MODELS } from "@/lib/models";
import Intake from "./intake";
import ShareButton from "./share-button";

const KEY = "workload-v1";
const NEW_LINE: Line = {
  modelId: "gpt-6.2-sol", requests: 40000, inputTokens: 2000, outputTokens: 300,
  task: "chat", quality: "good", prefixShare: 0.5, batchShare: 0,
};

const TASKS: [Task, string][] = [
  ["chat", "Chat"], ["classification", "Classification / extraction"],
  ["summarisation", "Summarisation"], ["code", "Code generation"],
  ["rag", "RAG / Q&A"], ["agentic", "Agentic / multi-step"],
];
const QUALITIES: [Quality, string][] = [
  ["frontier", "Must stay frontier"], ["good", "Good enough is fine"],
  ["cheapest", "Cheapest that works"],
];
const NUMBERS = [
  ["requests", "Requests per month", 1],
  ["inputTokens", "Input tokens per request", 1],
  ["outputTokens", "Output tokens per request", 1],
  ["prefixShare", "Repeated prefix (%)", 100],
  ["batchShare", "Can wait 24 hours (%)", 100],
] as const;

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n < 100 ? 2 : 0 });

function load(): Line[] {
  try {
    const saved: Line[] = JSON.parse(localStorage.getItem(KEY) ?? "");
    if (saved.length && saved.every((l) => MODELS.some((m) => m.id === l.modelId))) return saved;
  } catch {
    // nothing saved yet, or storage is blocked
  }
  return [NEW_LINE];
}

const field = "mt-1 w-full rounded border bg-background p-2";

export default function Calculator() {
  const [lines, setLines] = useState<Line[]>(load);
  // Set after AI intake: results stay hidden until the person has checked the values.
  const [review, setReview] = useState<string[] | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      // the form still works without saving
    }
  }, [lines]);

  const update = (index: number, patch: Partial<Line>) =>
    setLines(lines.map((l, i) => (i === index ? { ...l, ...patch } : l)));

  const results = lines.map(optimise);
  const current = results.reduce((sum, r) => sum + r.current, 0);
  const optimised = results.reduce((sum, r) => sum + r.optimised, 0);
  const saving = current - optimised;
  const levers = (["downgrade", "routing", "caching", "batch", "commitment"] as const).map(
    (name) => [name, results.reduce((sum, r) => sum + r.levers[name], 0)] as const,
  );
  const biggest = Math.max(...levers.map(([, v]) => v), 1);

  return (
    <div className="space-y-6">
      <Intake
        onLines={(found) => {
          setReview(found.map((l, i) => `Workload ${i + 1}: ${l.inferred.join(", ") || "nothing"}`));
          setLines(found.map((l) => ({
            modelId: l.modelId, requests: l.requests, inputTokens: l.inputTokens, outputTokens: l.outputTokens,
            task: l.task, quality: l.quality, prefixShare: l.prefixShare, batchShare: l.batchShare,
          })));
        }}
      />
      {lines.map((line, i) => (
        <fieldset key={i} className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2">
          <legend className="px-1 font-semibold">Workload {i + 1}</legend>
          <label>Current model
            <select className={field} value={line.modelId} onChange={(e) => update(i, { modelId: e.target.value })}>
              {MODELS.map((m) => <option key={m.id} value={m.id}>{m.provider}: {m.id}</option>)}
            </select>
          </label>
          <label>Task
            <select className={field} value={line.task} onChange={(e) => update(i, { task: e.target.value as Task })}>
              {TASKS.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
            </select>
          </label>
          <label>Quality needed
            <select className={field} value={line.quality} onChange={(e) => update(i, { quality: e.target.value as Quality })}>
              {QUALITIES.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
            </select>
          </label>
          {NUMBERS.map(([key, text, scale]) => (
            <label key={key}>{text}
              <input
                className={field} type="number" min={0} max={scale === 100 ? 100 : undefined}
                value={Math.round(line[key] * scale)}
                onChange={(e) => {
                  const n = Math.max(0, Number(e.target.value)) / scale;
                  update(i, { [key]: scale === 100 ? Math.min(1, n) : n });
                }}
              />
            </label>
          ))}
          {lines.length > 1 && (
            <button type="button" className="underline" onClick={() => setLines(lines.filter((_, j) => j !== i))}>
              Remove workload {i + 1}
            </button>
          )}
        </fieldset>
      ))}
      <button type="button" className="rounded border px-4 py-2" onClick={() => setLines([...lines, NEW_LINE])}>
        + Add workload
      </button>

      {review && (
        <div role="status" className="rounded-lg border-2 p-3">
          <p className="font-semibold">Check and edit the values above. These were guessed by AI:</p>
          <ul>{review.map((text) => <li key={text}>{text}</li>)}</ul>
          <button type="button" className="mt-2 rounded border px-4 py-2" onClick={() => setReview(null)}>
            Looks right, calculate
          </button>
        </div>
      )}

      <section hidden={review !== null} aria-live="polite" className="space-y-4">
        <h2 className="text-2xl font-bold">Your results</h2>
        <dl className="grid gap-3 sm:grid-cols-3">
          {[["Monthly spend now", current], ["Optimised monthly", optimised], ["Annual savings", saving * 12]].map(([text, v]) => (
            <div key={text} className="rounded-lg border p-3">
              <dt className="text-sm">{text}</dt>
              <dd className="text-2xl font-bold">{usd(v as number)}</dd>
            </div>
          ))}
        </dl>
        <ShareButton lines={lines} />

        {saving < 50 && <p>Your setup is already efficient. There is little to save.</p>}
        {saving > 1000 && (
          <p className="rounded-lg border-2 p-3 font-semibold">
            You could save over $1,000 a month. Meterline’s committed capacity can help you capture more of it.
          </p>
        )}

        <h3 className="font-semibold">Savings by lever (per month)</h3>
        <ul className="space-y-2">
          {levers.map(([name, v]) => (
            <li key={name}>
              <span className="capitalize">{name}</span>: {usd(v)}
              <div aria-hidden className="h-3 rounded bg-emerald-600" style={{ width: `${Math.max(0, (v / biggest) * 100)}%` }} />
            </li>
          ))}
        </ul>

        {results.map((r, i) => (
          <article key={i} className="rounded-lg border p-3">
            <h3 className="font-semibold">Workload {i + 1}: {lines[i].modelId} → {r.model.id}</h3>
            <p>{usd(r.current)} → {usd(r.optimised)} per month.</p>
            <p className="text-sm">
              {r.model.id === lines[i].modelId ? "Your model is already the cheapest that meets this quality." : "Cheapest model that meets your quality need for this task."}
              {r.routedTo && ` Assumes 30% of requests are easy and go to ${r.routedTo.id}.`}
            </p>
            <h4 className="mt-2 text-sm font-semibold">Top options (list price, before other savings)</h4>
            <ul className="text-sm">
              {r.top3.map((m) => (
                <li key={m.id}>{m.id} ({["small", "mid", "frontier"][m.tier - 1]} tier): ${m.input} in / ${m.output} out per 1M tokens</li>
              ))}
            </ul>
          </article>
        ))}
        <p className="text-sm">Estimates assume a 90% cache hit rate and a flat 20% Meterline discount off list price.</p>
      </section>
    </div>
  );
}
