import { describe, it, expect } from "vitest";
import { updateSprintTaskSchema } from "@/lib/validations/sprints";

const due = (dueDate: unknown) => updateSprintTaskSchema.safeParse({ dueDate }).success;

describe("sprint task dueDate", () => {
  it("accepts a real YYYY-MM-DD date or null", () => {
    expect(due("2026-12-31")).toBe(true);
    expect(due("2028-02-29")).toBe(true);
    expect(due(null)).toBe(true);
  });
  it("rejects dates that would break serialization", () => {
    expect(due("20266-12-15")).toBe(false);
    expect(due("2026-02-30")).toBe(false);
    expect(due("demain")).toBe(false);
    expect(due("")).toBe(false);
  });
});
