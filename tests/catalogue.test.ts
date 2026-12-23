import { describe, expect, it } from "vitest";
import { divisions, services, servicesIn } from "@/features/services/catalogue";

const expectedIds = Array.from({ length: 17 }, (_, i) => `5.${i + 1}`);
// Scope control: business profile section 6.
const excluded = /irrigation|drip|sprinkler|fertigation|swimming|pool|wastewater|sewage|sanitation|greywater|biodigester/i;

describe("service catalogue", () => {
  it("has the five divisions and the 17 services of the business profile", () => {
    expect(divisions).toHaveLength(5);
    expect(services.map((s) => s.id).sort()).toEqual([...expectedIds].sort());
  });

  it("gives every service a unique address inside a real division", () => {
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length);
    for (const service of services) expect(divisions.some((d) => d.slug === service.division)).toBe(true);
    for (const division of divisions) expect(servicesIn(division.slug).length).toBeGreaterThan(0);
  });

  it("never mentions an excluded business area", () => {
    for (const service of services) {
      const text = [service.title, service.summary, service.overview, service.note, ...service.scope, ...(service.suitableFor ?? [])].join(" ");
      expect(text, service.slug).not.toMatch(excluded);
    }
  });

  it("gives every service a summary and a scope of work", () => {
    for (const service of services) {
      expect(service.summary.length).toBeGreaterThan(10);
      expect(service.scope.length).toBeGreaterThan(2);
    }
  });
});
