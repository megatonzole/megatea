import type { Metadata } from "next";

export const metadata: Metadata = { title: "Design foundation" };

const brand = [
  { name: "Deep navy", hex: "#0B263B", className: "bg-navy" },
  { name: "Emerald green", hex: "#16711E", className: "bg-emerald" },
  { name: "Lime green", hex: "#84CB3E", className: "bg-lime" },
  { name: "Muted slate", hex: "#48606B", className: "bg-slate" },
  { name: "Soft green-grey", hex: "#C8D8C8", className: "bg-green-grey" },
  { name: "Pure white", hex: "#FFFFFF", className: "bg-white" },
];

const aquatic = [
  { name: "Aqua 50", hex: "#EAF8FC", className: "bg-aqua-50" },
  { name: "Aqua 100 (page)", hex: "#D5F1F9", className: "bg-aqua-100" },
  { name: "Aqua 200 (header)", hex: "#AEE3F2", className: "bg-aqua-200" },
  { name: "Wave light", hex: "#2A9CC4", className: "bg-wave-light" },
  { name: "Wave deep", hex: "#0B5C8A", className: "bg-wave-deep" },
];

function Swatches({ items }: { items: typeof brand }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((c) => (
        <li key={c.hex} className="min-w-0">
          <div className={`h-16 rounded-card border border-border ${c.className}`} />
          <p className="mt-2 text-sm font-bold">{c.name}</p>
          <p className="text-sm text-text-muted tabular-nums">{c.hex}</p>
        </li>
      ))}
    </ul>
  );
}

// Internal reference page for approving fonts and tokens. It is replaced by the
// real home page once the implementation plan is approved.
export default function DesignFoundationPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
      <p className="text-sm font-bold text-emerald">Internal reference, not the public website</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Megaton design foundation</h1>
      <p className="mt-3 max-w-2xl text-base text-text-muted">
        Fonts and colour tokens as implemented in code, for approval before any pages are built.
      </p>

      <section className="mt-12" aria-labelledby="type">
        <h2 id="type" className="text-2xl">Typography</h2>
        <div className="mt-4 rounded-card border border-border bg-surface p-6">
          <p className="text-sm text-text-muted">Headings: Universalis ADF Std Bold</p>
          <p className="mt-1 font-heading text-3xl font-bold">Engineering services</p>
          <p className="mt-6 text-sm text-text-muted">Body: Cantarell Regular and Bold</p>
          <p className="mt-1 text-base">
            Borehole construction for homes, institutions, farms, businesses and communities.
          </p>
          <p className="mt-1 text-base font-bold">Service titles use Cantarell Bold.</p>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="brand">
        <h2 id="brand" className="text-2xl">Brand colours (approved)</h2>
        <div className="mt-4">
          <Swatches items={brand} />
        </div>
      </section>

      <section className="mt-12" aria-labelledby="aquatic">
        <h2 id="aquatic" className="text-2xl">Aquatic website theme (proposed)</h2>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">
          Sampled from the website mockups. These values are not in the corporate design system and need approval.
        </p>
        <div className="mt-4">
          <Swatches items={aquatic} />
        </div>
      </section>
    </main>
  );
}
