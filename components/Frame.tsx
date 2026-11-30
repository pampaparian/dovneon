import Image from "next/image";
import type { Render } from "@/content/works";

type Props = {
  render?: Render;
  ratio?: string;
  sizes: string;
  priority?: boolean;
  label?: string;
};

export function Frame({ render, ratio = "4 / 5", sizes, priority, label }: Props) {
  if (!render) {
    return (
      <div className="frame frame-empty" style={{ aspectRatio: ratio }} aria-hidden="true">
        {label ? <span className="label">{label}</span> : null}
      </div>
    );
  }
  return (
    <div className="frame" style={{ aspectRatio: `${render.width} / ${render.height}` }}>
      <Image src={render.src} alt={render.alt} fill sizes={sizes} priority={priority} quality={90} />
    </div>
  );
}
