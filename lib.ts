import { site } from "@/content/site";
import { works, type Collection, type Render, type Work } from "@/content/works";

export function visibleWorks(): Work[] {
  const shown = works.filter((w) => !w.withheld);
  return site.launched ? shown.filter((w) => !w.draft) : shown;
}

// Works with at least one render get a page and an image.
export function shownWorks(): Work[] {
  return visibleWorks().filter((w) => w.cover || w.renders.length);
}

export function worksIn(collection: Collection): Work[] {
  return shownWorks().filter((w) => w.collection === collection);
}

// Commissions are listed whether or not their renders have arrived.
export function commissions(): Work[] {
  return visibleWorks().filter((w) => w.collection === "commissions");
}

export function findWork(slug: string): Work | undefined {
  return shownWorks().find((w) => w.slug === slug);
}

export function nextWork(slug: string): Work | undefined {
  const list = shownWorks();
  const i = list.findIndex((w) => w.slug === slug);
  return list.length > 1 ? list[(i + 1) % list.length] : undefined;
}

export function coverOf(work: Work): Render | undefined {
  return work.cover ?? work.renders[0];
}

export function clients(): string[] {
  return [...new Set(visibleWorks().flatMap((w) => (w.client ? [w.client] : [])))];
}
