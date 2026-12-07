import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Credits } from "@/components/Credits";
import { Hero } from "@/components/Hero";
import { Viewer } from "@/components/Viewer";
import { collections } from "@/content/works";
import { findWork, nextWork, shownWorks } from "@/lib";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return shownWorks().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = findWork((await params).slug);
  return work ? { title: work.title, description: work.summary } : {};
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();
  const all = work.cover ? [work.cover, ...work.renders] : work.renders;
  const next = nextWork(slug);
  return (
    <article className="work">
      <Hero work={work} label={collections[work.collection].title} title={work.title}>
        <div className="work-body">
          <Credits work={work} />
          {work.summary ? <p className="work-summary">{work.summary}</p> : null}
        </div>
      </Hero>

      {all.length > 1 ? (
        <div className="work-gallery">
          <Viewer
            plates={all.slice(1).map((r, i) => ({ render: r, title: `${work.title} ${String(i + 2).padStart(2, "0")}` }))}
            layout={work.layout ?? "screens"}
          />
        </div>
      ) : null}

      {next ? (
        <nav className="next" aria-label="Next work">
          <p className="label">Next</p>
          <Link href={`/work/${next.slug}`} className="next-title">
            {next.title}
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
