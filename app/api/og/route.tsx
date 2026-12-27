import { ImageResponse } from "next/og";
import { decode, totals, usd } from "@/lib/share";

export async function GET(req: Request) {
  const lines = decode(new URL(req.url).searchParams.get("d"));
  const headline = lines ? `${usd(totals(lines).annual)} a year` : "Find your savings";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#064e3b", color: "white" }}>
        <div style={{ fontSize: 48 }}>Possible LLM API savings</div>
        <div style={{ fontSize: 110 }}>{headline}</div>
        <div style={{ fontSize: 36 }}>LLM Cost Optimizer</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
