import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { decode, totals, usd } from "@/lib/share";

type Props = { searchParams: Promise<{ d?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { d } = await searchParams;
  const lines = decode(d);
  if (!lines) return { title: "LLM Cost Optimizer" };
  const title = `This LLM workload could save ${usd(totals(lines).annual)} a year`;
  const image = `/api/og?${new URLSearchParams({ d: d as string })}`;
  return {
    metadataBase: new URL("https://llm-cost-optimizer-sepia.vercel.app"),
    title,
    openGraph: { title, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, images: [image] },
  };
}

async function Report({ searchParams }: Props) {
  const lines = decode((await searchParams).d);
  if (!lines) return <p>This report link is not valid.</p>;
  const { results, current, optimised, annual } = totals(lines);
  return (
    <div className="space-y-4">
      <p className="text-2xl font-bold">Annual savings: {usd(annual)}</p>
      <p>{usd(current)} → {usd(optimised)} per month</p>
      {results.map((r, i) => (
        <article key={i} className="rounded-lg border p-3">
          <h2 className="font-semibold">{lines[i].modelId} → {r.model.id}</h2>
          <p>{lines[i].requests.toLocaleString("en-US")} requests a month, {lines[i].inputTokens} input and {lines[i].outputTokens} output tokens.</p>
          <p>{usd(r.current)} → {usd(r.optimised)} per month</p>
        </article>
      ))}
      <p className="text-sm">Estimates from list prices, assuming a 90% cache hit rate and a 20% Meterline discount.</p>
    </div>
  );
}

export default function SharedReport(props: Props) {
  return (
    <main className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-4 text-3xl font-bold">LLM cost report</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Report {...props} />
      </Suspense>
      <Link href="/" className="mt-6 inline-block underline">Check your own workload</Link>
    </main>
  );
}
