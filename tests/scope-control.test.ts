import { describe, expect, it } from "vitest";
import { findExcludedArea } from "@/lib/scope-control";

describe("scope control", () => {
  it("flags the three excluded business areas", () => {
    expect(findExcludedArea("Drip irrigation for farms")).toBe("irrigation");
    expect(findExcludedArea("Swimming pool filtration")).toBe("swimming pools");
    expect(findExcludedArea("Sewage pumping stations")).toBe("wastewater and sanitation");
  });

  it("allows the approved services", () => {
    expect(findExcludedArea("Farm water supply and livestock watering points")).toBeNull();
    expect(findExcludedArea("Water treatment for borehole, surface-source and municipal supply water")).toBeNull();
    expect(findExcludedArea("Rainwater harvesting and automatic level controls")).toBeNull();
  });
});
