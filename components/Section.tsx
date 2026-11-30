import type { ReactNode } from "react";

type Props = {
  label: string;
  title?: string;
  text?: string;
  children?: ReactNode;
  id?: string;
};

export function Section({ label, title, text, children, id }: Props) {
  return (
    <section className="section" id={id}>
      <div className="section-head">
        <p className="label">{label}</p>
        {title ? <h2 className="section-title">{title}</h2> : null}
        {text ? <p className="section-text">{text}</p> : null}
      </div>
      {children}
    </section>
  );
}
