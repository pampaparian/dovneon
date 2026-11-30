import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/works";
import { coverOf } from "@/lib";

type Props = {
  work: Work;
  label: string;
  title: string;
  children?: React.ReactNode;
  link?: boolean;
};

// Full-screen opening view: the image at full viewport height, the words beside it.
export function Hero({ work, label, title, children, link }: Props) {
  const render = coverOf(work);
  if (!render) return null;
  const meta = [work.title, work.year].filter(Boolean).join(", ");
  return (
    <section className="fullscreen">
      <div className="fullscreen-text">
        <p className="label">{label}</p>
        <h1 className="statement">{title}</h1>
        {children}
      </div>
      <figure className="fullscreen-figure">
        <Image
          src={render.src}
          alt={render.alt}
          width={render.width}
          height={render.height}
          sizes="(max-width: 800px) 100vw, 60vw"
          priority
          quality={92}
        />
        <figcaption className="meta">{link ? <Link href={`/work/${work.slug}`}>{meta}</Link> : meta}</figcaption>
      </figure>
    </section>
  );
}
