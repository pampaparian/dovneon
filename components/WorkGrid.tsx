import type { Work } from "@/content/works";
import { WorkCard } from "./WorkCard";

export function WorkGrid({ works, priority }: { works: Work[]; priority?: boolean }) {
  return (
    <div className="grid">
      {works.map((work, i) => (
        <WorkCard key={work.slug} work={work} priority={priority && i < 2} />
      ))}
    </div>
  );
}
