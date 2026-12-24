import type { Clip } from "./photos";

// Short silent site clips. They never play by themselves.
export function ClipList({ clips }: { clips: Clip[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {clips.map((clip) => (
        <li key={clip.id} className="reveal min-w-0">
          <figure className="h-full overflow-hidden rounded-card border border-border bg-surface shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={`/videos/${clip.id}.jpg`}
              aria-label={clip.title}
              className={`w-full bg-navy object-cover ${clip.portrait ? "aspect-[4/5]" : "aspect-video"}`}
            >
              <source src={`/videos/${clip.id}.mp4`} type="video/mp4" />
            </video>
            <figcaption className="p-4">
              <span className="block font-bold">{clip.title}</span>
              <span className="mt-1 block text-text-muted">{clip.caption} Silent clip.</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
