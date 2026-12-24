import { describe, expect, it } from "vitest";
import { validateEnquiry } from "@/features/enquiries/validation";

const slugs = ["solar-power-systems"];

const valid = {
  service: "solar-power-systems",
  fullName: "  Jane   Wanjiru ",
  phone: "0712 345 678",
  email: "",
  location: "Nakuru",
  details: "Solar power for a three-bedroom house.",
};

describe("enquiry validation", () => {
  it("accepts a complete request and tidies the text", () => {
    const result = validateEnquiry("quotation", valid, slugs);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.fullName).toBe("Jane Wanjiru");
      expect(result.data.email).toBeNull();
      expect(result.data.serviceSlug).toBe("solar-power-systems");
    }
  });

  it("accepts a request with no service chosen", () => {
    const result = validateEnquiry("site_assessment", { ...valid, service: "" }, slugs);
    expect(result.ok && result.data.serviceSlug).toBeNull();
  });

  it("rejects an unknown service, a bad phone, a bad email and thin details", () => {
    const result = validateEnquiry("quotation", {
      ...valid,
      service: "swimming-pools",
      phone: "call me",
      email: "not-an-email",
      details: "help",
    }, slugs);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(["details", "email", "phone", "service"]);
  });

  it("requires name and location", () => {
    const result = validateEnquiry("quotation", { ...valid, fullName: "", location: "" }, slugs);
    expect(!result.ok && Object.keys(result.errors).sort()).toEqual(["fullName", "location"]);
  });
});
