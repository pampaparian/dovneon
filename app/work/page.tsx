import type { Metadata } from "next";
import { CommissionList } from "@/components/CommissionList";
import { Section } from "@/components/Section";
import { WorkGrid } from "@/components/WorkGrid";
import { collections, type Collection } from "@/content/works";
import { commissions, worksIn } from "@/lib";

export const metadata: Metadata = { title: "Work" };

const count = (n: number) => `${n} ${n === 1 ? "work" : "works"}`;

export default function WorkIndex() {
  const order: Collection[] = ["new", "editorial", "spatial"];
  const listed = commissions();
  return (
    <>
      <section className="hero hero-small">
        <p className="label">Index</p>
        <h1 className="statement">Work</h1>
      </section>
      {order.map((c) => {
        const list = worksIn(c);
        return list.length ? (
          <Section key={c} label={count(list.length)} title={collections[c].title} text={collections[c].text}>
            <WorkGrid works={list} priority={c === "new"} />
          </Section>
        ) : null;
      })}
      {listed.length ? (
        <Section label={count(listed.length)} title={collections.commissions.title} text={collections.commissions.text}>
          <CommissionList works={listed} />
        </Section>
      ) : null}
    </>
  );
}
