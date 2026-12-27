"use client";

import { useState } from "react";
import type { Line } from "@/lib/engine";
import { sharePath } from "@/lib/share";

export default function ShareButton({ lines }: { lines: Line[] }) {
  const [url, setUrl] = useState("");
  return (
    <div className="space-y-2">
      <button
        type="button" className="rounded border px-4 py-2"
        onClick={() => {
          const link = window.location.origin + sharePath(lines);
          setUrl(link);
          navigator.clipboard?.writeText(link).catch(() => {});
        }}
      >
        Share this report
      </button>
      {url && (
        <p className="break-all text-sm">
          Public link (models, volumes and savings): <a className="underline" href={url}>{url}</a>
        </p>
      )}
    </div>
  );
}
