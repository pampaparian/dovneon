import Link from "next/link";
import { CommissionList } from "@/components/CommissionList";
import { Disciplines } from "@/components/Disciplines";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Viewer, type Plate } from "@/components/Viewer";
import { site } from "@/content/site";
import { collections, type Work } from "@/content/works";
import { commissions, coverOf, findWork, worksIn } from "@/lib";

const plate = (w: Work): Plate => ({
  render: coverOf(w)!,
  title: w.title,
  meta: w.year,
  href: `/work/${w.slug}`,
});

export default function Home() {
  const fresh = worksIn("new");
  const hero = findWork(site.hero) ?? fresh[0];
  const editorial = worksIn("editorial");
  const listed = commissions();
  return (
    <>
      {hero ? (
        <Hero work={hero} label={site.person} title={site.statement} link />
      ) : (
        <section className="hero">
          <p className="label">{site.person}</p>
          <h1 className="statement">{site.statement}</h1>
        </section>
      )}

      {fresh.length ? (
        <Section label="2026" title={collections.new.title} text={collections.new.text} id="new">
          <Viewer plates={fresh.map(plate)} layout="plates" priority={1} />
        </Section>
      ) : null}

      {editorial.map((w) => (
        <Section
          key={w.slug}
          label={collections.editorial.title}
          title={w.title}
          text={[w.year, w.roles.join(", ")].filter(Boolean).join(" · ")}
        >
          <Viewer
            plates={w.renders.map((r, i) => ({ render: r, title: `${w.title} ${String(i + 1).padStart(2, "0")}` }))}
            layout="grid"
          />
          <p className="more">
            <Link href={`/work/${w.slug}`}>{w.title}</Link>
          </p>
        </Section>
      ))}

      {listed.length ? (
        <Section label="Selected" title={collections.commissions.title} text={collections.commissions.text}>
          <CommissionList works={listed} />
        </Section>
      ) : null}

      <Section label="Practice" title="Disciplines">
        <Disciplines />
        <p className="more">
          <Link href="/profile">Profile</Link>
        </p>
      </Section>
    </>
  );
}
