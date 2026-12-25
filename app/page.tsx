"use client";

import dynamic from "next/dynamic";

// Client only, so the saved form can be read on first render.
const Calculator = dynamic(() => import("./calculator"), { ssr: false });

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl p-4">
      <h1 className="text-3xl font-bold">LLM Cost Optimizer</h1>
      <p className="mb-6 mt-1">See what your LLM workload costs and where you can save.</p>
      <Calculator />
    </main>
  );
}
