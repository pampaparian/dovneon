import { site } from "@/content/site";
import { works, type Collection, type Work } from "@/content/works";

export function visibleWorks(): Work[] {
  return site.launched ? works.filter((w) => !w.draft) : works;
}

export function worksIn(collection: Collection): Work[] {
  return visibleWorks().filter((w) => w.collection === collection);
}

export function findWork(slug: string): Work | undefined {
  return visibleWorks().find((w) => w.slug === slug);
}

export function nextWork(slug: string): Work | undefined {
  const list = visibleWorks();
  const i = list.findIndex((w) => w.slug === slug);
  return list.length > 1 ? list[(i + 1) % list.length] : undefined;
}

export function clients(): string[] {
  return [...new Set(visibleWorks().flatMap((w) => (w.client ? [w.client] : [])))];
}
