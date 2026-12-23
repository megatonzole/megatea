import { headingText } from "@/lib/heading";

export function PageHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="text-center">
      <h1 className="text-3xl text-balance sm:text-4xl lg:text-5xl">{headingText(title)}</h1>
      {lead ? <p className="mx-auto mt-3 max-w-2xl text-lg text-pretty">{lead}</p> : null}
    </header>
  );
}
