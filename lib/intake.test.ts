import { describe, expect, it } from "vitest";
import { MODEL_IDS, parseIntake } from "./intake";

const line = {
  modelId: MODEL_IDS[0], requests: 100, inputTokens: 500, outputTokens: 200,
  task: "chat", quality: "good", prefixShare: 0.5, batchShare: 0, inferred: [],
};
const json = (value: object) => JSON.stringify({ lines: [value] });

describe("parseIntake", () => {
  it("accepts a valid line", () => {
    expect(parseIntake(json(line))).toHaveLength(1);
  });
  it("rejects an unknown model", () => {
    expect(parseIntake(json({ ...line, modelId: "nope" }))).toBeNull();
  });
  it("rejects text that is not JSON", () => {
    expect(parseIntake("sorry")).toBeNull();
  });
});