import Link from "next/link";
import type { Work } from "@/content/works";
import { coverOf } from "@/lib";

// Commissions as a list, so a work whose renders have not arrived shows no empty frame.
export function CommissionList({ works }: { works: Work[] }) {
  return (
    <ol className="commissions">
      {works.map((w) => {
        const studio = w.credits.find((c) => c.role === "Studio" || c.role === "Company");
        const title = coverOf(w) ? <Link href={`/work/${w.slug}`}>{w.title}</Link> : w.title;
        return (
          <li key={w.slug} className="commission">
            <p className="meta">{w.year}</p>
            <div>
              <h3 className="commission-title">{title}</h3>
              {w.client && w.client !== w.title ? <p className="meta">{w.client}</p> : null}
            </div>
            <div className="commission-body">
              {w.roles.length ? <p>{w.roles.join(", ")}</p> : null}
              {studio ? <p className="meta">Through {studio.name}</p> : null}
              {w.summary ? <p className="meta">{w.summary}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
