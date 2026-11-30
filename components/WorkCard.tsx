import Link from "next/link";
import type { Work } from "@/content/works";
import { Frame } from "./Frame";

export function WorkCard({ work, priority }: { work: Work; priority?: boolean }) {
  const meta = [work.client !== work.title ? work.client : undefined, work.year].filter(Boolean);
  return (
    <Link href={`/work/${work.slug}`} className="card">
      <Frame
        render={work.cover ?? work.renders[0]}
        sizes="(max-width: 800px) 100vw, 50vw"
        priority={priority}
        label="Render pending"
      />
      <div className="card-text">
        <h3 className="card-title">{work.title}</h3>
        {meta.length ? <p className="meta">{meta.join(" · ")}</p> : null}
      </div>
    </Link>
  );
}
