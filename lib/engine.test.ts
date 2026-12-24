import { describe, expect, it } from "vitest";
import { cost, optimise, requiredTier, type Line } from "./engine";
import { MODELS } from "./models";

const model = (id: string) => MODELS.find((m) => m.id === id)!;
const line: Line = {
  modelId: "claude-opus-5-6", requests: 1_000_000, inputTokens: 1000, outputTokens: 100,
  task: "chat", quality: "frontier", prefixShare: 0.5, batchShare: 0.5,
};

describe("cost engine", () => {
  it("computes current cost from list prices", () => {
    expect(cost(model("claude-opus-5-6"), line)).toBeCloseTo(6000);
  });
  it("prices cache reads and writes", () => {
    // 500 fresh*4 + 500*(0.9*0.2 + 0.1*5) + 100*20
    expect(cost(model("claude-opus-5-6"), line, true)).toBeCloseTo(4340);
  });
  it("applies batch discount to the waiting share only", () => {
    expect(cost(model("claude-opus-5-6"), line, false, true)).toBeCloseTo(4500);
  });
  it("does not double-count levers", () => {
    const r = optimise(line);
    const sum = Object.values(r.levers).reduce((a, b) => a + b, 0);
    expect(sum).toBeCloseTo(r.current - r.optimised);
    expect(r.optimised).toBeGreaterThan(0);
  });
  it("keeps the required quality tier", () => {
    expect(optimise(line).model.tier).toBe(3);
    expect(requiredTier("code", "cheapest")).toBe(2);
  });
  it("never recommends a dearer model", () => {
    const r = optimise({ ...line, modelId: "mistral-5-nano", quality: "cheapest" });
    expect(r.levers.downgrade).toBe(0);
  });
  it("uses the long prompt price", () => {
    const long = { ...line, inputTokens: 200_000, outputTokens: 0, requests: 1 };
    expect(cost(model("claude-haiku-5-5"), long)).toBeCloseTo(0.1);
  });
  it("rejects an unknown model", () => {
    expect(() => optimise({ ...line, modelId: "nope" })).toThrow("Unknown model");
  });
});
