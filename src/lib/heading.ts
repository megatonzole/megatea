// Headings are set in Universalis ADF Std Bold, whose ampersand is drawn in an
// old-style "Et" shape. The owner chose to spell out "and" in headings instead.
export function headingText(text: string): string {
  return text.replaceAll(" & ", " and ");
}
