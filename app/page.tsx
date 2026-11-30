import Link from "next/link";
import { Disciplines } from "@/components/Disciplines";
import { Section } from "@/components/Section";
import { WorkGrid } from "@/components/WorkGrid";
import { site } from "@/content/site";
import { collections } from "@/content/works";
import { worksIn } from "@/lib";

export default function Home() {
  const commissions = worksIn("commissions");
  const spatial = worksIn("spatial");
  return (
    <>
      <section className="hero">
        <p className="label">{site.person}</p>
        <h1 className="statement">{site.statement}</h1>
      </section>

      {commissions.length ? (
        <Section label="Selected" title={collections.commissions.title} text={collections.commissions.text}>
          <WorkGrid works={commissions} priority />
        </Section>
      ) : null}

      {spatial.length ? (
        <Section label="Selected" title={collections.spatial.title} text={collections.spatial.text}>
          <WorkGrid works={spatial} />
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
