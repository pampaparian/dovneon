import type { Metadata } from "next";
import { Disciplines } from "@/components/Disciplines";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { clients } from "@/lib";

export const metadata: Metadata = { title: "Profile" };

export default function Profile() {
  const list = clients();
  return (
    <>
      <section className="hero hero-small">
        <p className="label">Profile</p>
        <h1 className="statement">{site.person}</h1>
        <div className="intro">
          {site.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <Section label="Practice" title="Disciplines">
        <Disciplines />
      </Section>

      {list.length ? (
        <Section label="Clients" title="Selected clients">
          <ul className="clients">
            {list.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}
