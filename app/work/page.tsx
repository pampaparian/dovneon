import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { WorkGrid } from "@/components/WorkGrid";
import { collections, type Collection } from "@/content/works";
import { worksIn } from "@/lib";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  const order: Collection[] = ["commissions", "spatial"];
  return (
    <>
      <section className="hero hero-small">
        <p className="label">Index</p>
        <h1 className="statement">Work</h1>
      </section>
      {order.map((c) => {
        const list = worksIn(c);
        return list.length ? (
          <Section key={c} label={`${list.length} ${list.length === 1 ? "work" : "works"}`} title={collections[c].title} text={collections[c].text}>
            <WorkGrid works={list} />
          </Section>
        ) : null;
      })}
    </>
  );
}
