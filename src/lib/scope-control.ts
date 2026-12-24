// Business profile section 6: these areas must stay out of every surface,
// including what staff type into the dashboard.
const excluded: [RegExp, string][] = [
  [/\birrigation\b|\bdrip\b|\bsprinklers?\b|\bfertigation\b/i, "irrigation"],
  [/\bswimming\b|\bpools?\b/i, "swimming pools"],
  [/\bwastewater\b|\bsewage\b|\bsanitation\b|\bgreywater\b|\bbiodigesters?\b/i, "wastewater and sanitation"],
];

/** Returns the excluded business area a text mentions, or null. */
export function findExcludedArea(text: string): string | null {
  for (const [pattern, area] of excluded) if (pattern.test(text)) return area;
  return null;
}
