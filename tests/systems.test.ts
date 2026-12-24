import { describe, expect, it } from "vitest";
import { systemForService, systems } from "@/features/models/systems";
import { findExcludedArea } from "@/lib/scope-control";

describe("engineering model explanations", () => {
  it("has four systems with unique, explained parts", () => {
    expect(systems.map((s) => s.id)).toEqual(["borehole", "pumping", "solar", "treatment"]);
    for (const system of systems) {
      const ids = system.parts.map((p) => p.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBeGreaterThanOrEqual(4);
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

  it("maps service pages only to systems that exist", () => {
    const ids = systems.map((s) => s.id);
    for (const id of Object.values(systemForService)) expect(ids).toContain(id);
  });
});
