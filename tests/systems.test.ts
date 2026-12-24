import { describe, expect, it } from "vitest";
import { systemForService, systems } from "@/features/models/systems";
import { findExcludedArea } from "@/lib/scope-control";

describe("engineering model explanations", () => {
  it("has twelve systems with unique, explained parts", () => {
    expect(systems).toHaveLength(12);
    expect(new Set(systems.map((s) => s.id)).size).toBe(12);
    for (const system of systems) {
      const ids = system.parts.map((p) => p.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBeGreaterThanOrEqual(4);
      expect(Object.values(systemForService)).toContain(system.id);
      for (const part of system.parts) {
        expect(part.name.length).toBeGreaterThan(2);
        expect(part.text.length).toBeGreaterThan(15);
      }
    }
  });

  it("never mentions an excluded business area", () => {
    for (const system of systems) {
      const text = [system.title, system.intro, ...system.parts.flatMap((p) => [p.name, p.text])].join(" ");
      expect(findExcludedArea(text)).toBeNull();
    }
  });

  it("gives every one of the 17 services a model", () => {
    expect(Object.keys(systemForService)).toHaveLength(17);
  });

  it("maps service pages only to systems that exist", () => {
    const ids = systems.map((s) => s.id);
    for (const id of Object.values(systemForService)) expect(ids).toContain(id);
  });
});
