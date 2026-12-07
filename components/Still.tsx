import Image from "next/image";
import type { Render } from "@/content/works";

// An image, or a silent looping film when the render has one.
export function Still({ render, sizes, priority, quality }: { render: Render; sizes: string; priority?: boolean; quality: number }) {
  if (render.video)
    return (
      <video src={render.video} poster={render.src} aria-label={render.alt} autoPlay muted loop playsInline preload="metadata" />
    );
  return (
    <Image
      src={render.src}
      alt={render.alt}
      width={render.width}
      height={render.height}
      sizes={sizes}
      priority={priority}
      quality={quality}
    />
  );
}
