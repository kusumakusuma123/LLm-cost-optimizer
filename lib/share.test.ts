import { describe, expect, it } from "vitest";
import type { Line } from "./engine";
import { decode, sharePath } from "./share";

const line: Line = {
  modelId: "gpt-6.2-sol", requests: 1000, inputTokens: 500, outputTokens: 100,
  task: "chat", quality: "good", prefixShare: 0.5, batchShare: 0,
};
const query = (path: string) => new URLSearchParams(path.split("?")[1]).get("d");

describe("share link", () => {
  it("round-trips workload lines and drops extra fields", () => {
    const withEmail = { ...line, email: "a@b.com" };
    expect(decode(query(sharePath([withEmail])))).toEqual([line]);
  });
  it("rejects invalid data", () => {
    expect(decode("not json")).toBeNull();
    expect(decode(JSON.stringify([{ ...line, modelId: "nope" }]))).toBeNull();
  });
});
