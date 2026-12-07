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

const renders = (w: Work): Plate[] =>
  (w.cover ? [w.cover, ...w.renders] : w.renders).map((r) => ({
    render: r,
    title: w.title,
    meta: w.year,
    href: `/work/${w.slug}`,
  }));

// One work per screen. Commissions come first, then spatial and retail studies, then new work.
export default function Home() {
  const fresh = worksIn("new");
  const hero = findWork(site.hero) ?? fresh[0];
  const spaces = worksIn("spatial");
  const cases = worksIn("commissions");
  const culture = worksIn("culture");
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

      {cases.map((w) => (
        <Section key={w.slug} label={w.year ?? "Commission"} title={w.title} text={w.summary} id={w.slug}>
          <Viewer plates={renders(w)} layout={w.layout ?? "screens"} />
        </Section>
      ))}

      {spaces.length ? (
        <Section label="Spaces" title={collections.spatial.title} text={collections.spatial.text} id="spaces">
          <Viewer plates={spaces.map(plate)} layout="screens" />
        </Section>
      ) : null}

      {fresh.length ? (
        <Section label="2026" title={collections.new.title} text={collections.new.text} id="new">
          <Viewer plates={fresh.map(plate)} layout="screens" />
        </Section>
      ) : null}

      {culture.map((w) => (
        <Section key={w.slug} label={w.year ?? collections.culture.title} title={w.title} text={w.summary} id={w.slug}>
          <Viewer plates={renders(w)} layout={w.layout ?? "screens"} />
        </Section>
      ))}

      {listed.length ? (
        <Section label="Selected" title={collections.commissions.title} text={collections.commissions.text}>
          <CommissionList works={listed} />
        </Section>
      ) : null}

      <Section label="Practice" title="Disciplines">
        <Disciplines />
      </Section>
    </>
  );
}
