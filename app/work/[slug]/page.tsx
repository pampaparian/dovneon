import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Credits } from "@/components/Credits";
import { Frame } from "@/components/Frame";
import { collections } from "@/content/works";
import { findWork, nextWork, visibleWorks } from "@/lib";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleWorks().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = findWork((await params).slug);
  return work ? { title: work.title, description: work.summary } : {};
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();
  const [hero, ...rest] = work.cover ? [work.cover, ...work.renders] : work.renders;
  const next = nextWork(slug);
  return (
    <article className="work">
      <header className="work-head">
        <p className="label">{collections[work.collection].title}</p>
        <h1 className="statement">{work.title}</h1>
      </header>

      <Frame render={hero} ratio="16 / 9" sizes="100vw" priority label="Render pending" />

      <div className="work-body">
        <Credits work={work} />
        {work.summary ? <p className="work-summary">{work.summary}</p> : null}
      </div>

      {rest.length ? (
        <div className="gallery">
          {rest.map((r) => (
            <Frame key={r.src} render={r} sizes="(max-width: 800px) 100vw, 80vw" />
          ))}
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
