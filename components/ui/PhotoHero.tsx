import Image from "next/image";
import { Container } from "./Container";
import { Breadcrumbs } from "./Breadcrumbs";
import type { Crumb } from "@/lib/schema";

/**
 * Full-width photo header with a dark overlay and an animated heading:
 * the accent bar grows, then each word of the title rises into place.
 * Animations are turned off for visitors who prefer reduced motion.
 */
export function PhotoHero({
  src,
  alt,
  title,
  crumbs,
  cta,
  headingId,
  imageClassName = "object-[center_35%]",
}: {
  src: string;
  alt: string;
  title: string;
  crumbs?: Crumb[];
  cta?: { label: string; href: string };
  headingId?: string;
  /** Focal point of the photo, e.g. "object-[center_35%]" */
  imageClassName?: string;
}) {
  const words = title.split(" ");
  return (
    <section className="relative isolate overflow-hidden bg-[#0f1a33]">
      <Image src={src} alt={alt} fill priority sizes="100vw" className={`-z-20 object-cover ${imageClassName}`} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(12,20,42,0.88)_0%,rgb(12,20,42,0.7)_45%,rgb(12,20,42,0.35)_100%)]" />
      <Container className="relative py-14 sm:py-20 lg:py-28">
        {crumbs && (
          <div className="mb-8 [&_a]:text-white/80 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/60">
            <Breadcrumbs items={crumbs} />
          </div>
        )}
        <span aria-hidden="true" className="hero-bar block h-1 w-12 rounded-full bg-primary-500" />
        <h1 id={headingId} className="mt-5 max-w-2xl text-4xl leading-[1.05] font-bold text-white sm:text-5xl lg:text-6xl" aria-label={title}>
          {words.map((w, i) => (
            <span key={i} aria-hidden="true" className="hero-word inline-block" style={{ animationDelay: `${150 + i * 90}ms` }}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        {cta && (
          <a
            href={cta.href}
            className="hero-cta mt-8 inline-flex h-12 items-center rounded-full bg-primary-600 px-6 font-semibold text-white transition-colors hover:bg-primary-700"
            style={{ animationDelay: `${300 + words.length * 90}ms` }}
          >
            {cta.label}
          </a>
        )}
      </Container>
    </section>
  );
}
