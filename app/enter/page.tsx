import type { Metadata } from "next";
import { site } from "@/content/site";
import { EnterForm } from "./EnterForm";

export const metadata: Metadata = { title: "Private portfolio", robots: { index: false, follow: false } };

export default async function Enter({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next = "/" } = await searchParams;
  return (
    <section className="gate">
      <div className="gate-text">
        <p className="label">{site.person}</p>
        <h1 className="gate-title">A private portfolio, shown by invitation.</h1>
        <EnterForm next={next} />
      </div>
    </section>
  );
}
