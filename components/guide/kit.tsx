import type { ReactNode } from "react";
import { Info, type LucideIcon } from "lucide-react";
import { MapleLeaf } from "@/components/home/MapleLeaf";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailCard } from "@/components/ui/EmailCard";
import { PhoneDisclosure } from "@/components/ui/PhoneDisclosure";
import { faqSchema } from "@/lib/schema";

/** Shared pieces of the long guide pages (PR programs, Admission, Best Province). */

export const H2 = "text-[2rem] leading-[1.08] font-bold tracking-[-0.015em] text-balance sm:text-5xl";
export const H3 = "text-[1.6rem] leading-[1.1] font-bold text-balance sm:text-4xl";
/** overflow-x-clip: PhoneDisclosure tap areas reach past the text on phones */
export const SECTION = "overflow-x-clip py-10 sm:py-20 lg:py-28";
export const BODY = "leading-relaxed text-ink sm:text-[1.0625rem]";
export const LINKS = "[&_a]:font-semibold [&_a]:text-primary-700 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary-800";
export const LINKS_DARK = "[&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4";

/** External link that opens in a new tab. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Phones: supporting paragraphs open on tap. Larger screens: always shown, no button. */
export function ReadMore({
  id,
  label,
  className = "",
  dark = false,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`max-sm:rounded-2xl max-sm:border max-sm:p-5 ${dark ? "max-sm:border-white/30" : "max-sm:border-line max-sm:bg-white"}`}>
      <PhoneDisclosure
        titleId={id}
        dark={dark}
        headerClassName="sm:hidden"
        header={
          <p id={id} className={`font-semibold ${dark ? "text-white" : "text-black"}`}>
            {label}
          </p>
        }
        panelClassName={`leading-relaxed max-sm:mt-4 ${className}`}
      >
        {children}
      </PhoneDisclosure>
    </div>
  );
}

/** Section title on the left, its opening text on the right. */
export function SplitHead({ id, title, dark = false, children }: { id: string; title: string; dark?: boolean; children?: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
      <h2 id={id} className={`${H2} ${dark ? "" : "text-black"}`}>
        {title}
      </h2>
      {children && (
        <div className={`max-w-[66ch] space-y-4 leading-relaxed sm:text-[1.0625rem] ${dark ? `text-white/80 ${LINKS_DARK}` : `text-ink ${LINKS}`}`}>{children}</div>
      )}
    </div>
  );
}

export function Note({ icon: Icon = Info, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <p className={`flex gap-3 rounded-2xl bg-primary-50 p-4 leading-relaxed text-ink sm:p-6 sm:text-[1.0625rem] ${LINKS}`}>
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
      <span>{children}</span>
    </p>
  );
}

/** Black panel with rounded corners on large screens and a faint maple leaf. */
export function BlackPanel({ labelledBy, id, children }: { labelledBy: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="lg:py-6">
      <div className={`relative isolate overflow-hidden bg-black text-white lg:mx-6 lg:rounded-[2.5rem] ${SECTION}`}>
        <MapleLeaf className="absolute -top-24 -right-40 -z-10 w-[36rem] rotate-12 text-white/[0.05] sm:w-[52rem]" />
        <Container>{children}</Container>
      </div>
    </section>
  );
}

export type Step = { title: string; body: ReactNode };

/** Numbered steps with large numerals. On phones each step opens on tap (the first is open). */
export function Steps({ id, steps, dark = false, columns = 2 }: { id: string; steps: Step[]; dark?: boolean; columns?: 1 | 2 }) {
  return (
    <ol className={`mt-6 border-t-2 sm:mt-12 ${dark ? "border-primary-600" : "border-black"} ${columns === 2 ? "lg:grid lg:grid-cols-2 lg:gap-x-16" : ""}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`relative border-b py-4 sm:py-8 sm:pl-24 ${dark ? "border-white/20" : "border-line"}`}>
          <span
            aria-hidden="true"
            className={`absolute top-7 left-0 hidden font-display text-7xl leading-none font-bold tabular-nums sm:block ${dark ? "text-primary-500" : "text-primary-600"}`}
          >
            {i + 1}
          </span>
          <PhoneDisclosure
            titleId={`${id}-${i + 1}`}
            defaultOpen={i === 0}
            dark={dark}
            header={
              <h3 id={`${id}-${i + 1}`} className={`flex gap-3 text-[1.3rem] leading-tight font-bold sm:text-[1.75rem] ${dark ? "" : "text-black"}`}>
                <span aria-hidden="true" className={`sm:hidden ${dark ? "text-primary-500" : "text-primary-600"}`}>
                  {i + 1}
                </span>
                <span>
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </span>
              </h3>
            }
            panelClassName={`mt-2 max-w-[66ch] leading-relaxed sm:mt-3 ${dark ? `text-white/80 ${LINKS_DARK}` : `text-ink ${LINKS}`}`}
          >
            <p>{s.body}</p>
          </PhoneDisclosure>
        </li>
      ))}
    </ol>
  );
}

export type Topic = { icon: LucideIcon; title: string; body: ReactNode };

/** Titled topics with an icon, separated by rules. On phones each opens on tap. */
export function Topics({ id, items, dark = false, className = "" }: { id: string; items: Topic[]; dark?: boolean; className?: string }) {
  return (
    <ul className={className}>
      {items.map((t, i) => (
        <li key={t.title} className={`border-t py-4 sm:py-8 ${dark ? "border-white/25" : "border-line"}`}>
          <PhoneDisclosure
            titleId={`${id}-${i + 1}`}
            dark={dark}
            header={
              <div className="flex items-center gap-3 sm:gap-4">
                <t.icon aria-hidden="true" className={`size-7 shrink-0 sm:size-9 ${dark ? "text-primary-500" : "text-primary-600"}`} strokeWidth={1.5} />
                <h3 id={`${id}-${i + 1}`} className={`text-[1.3rem] leading-tight font-bold sm:text-[1.75rem] ${dark ? "" : "text-black"}`}>
                  {t.title}
                </h3>
              </div>
            }
            panelClassName={`mt-2 leading-relaxed sm:mt-4 ${dark ? `text-white/80 ${LINKS_DARK}` : `text-ink ${LINKS}`}`}
          >
            <p>{t.body}</p>
          </PhoneDisclosure>
        </li>
      ))}
    </ul>
  );
}

/** Red closing panel: a statement in large type, supporting text and the advisor button. */
export function PlanPanel({ title, lead, children }: { title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby="plan" className="px-4 py-10 sm:px-6 sm:py-20">
      <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-3xl bg-primary-700 px-5 py-9 text-white sm:px-12 sm:py-16 lg:rounded-[2.5rem] lg:px-20 lg:py-20">
        <MapleLeaf className="absolute -right-28 -bottom-40 -z-10 w-[34rem] rotate-12 text-primary-800/60" />
        <h2 id="plan" className={`${H2} max-w-3xl`}>
          {title}
        </h2>
        <div className="mt-5 grid gap-5 sm:mt-10 lg:grid-cols-2 lg:gap-16">
          <p className="font-display text-xl leading-snug font-semibold text-pretty sm:text-[1.75rem]">{lead}</p>
          <ReadMore id="more-plan" label="How CanEdu helps" dark className={`space-y-4 text-white/90 sm:text-[1.0625rem] ${LINKS_DARK}`}>
            {children}
          </ReadMore>
        </div>
        <Button href="/contact" variant="white" size="lg" className="mt-8 w-full sm:mt-12 sm:w-auto">
          Speak to an Advisor
        </Button>
      </div>
    </section>
  );
}

/** Heading and email card on the left, questions on the right. */
export function GuideFaq({ faqs, id }: { faqs: { q: string; a: string }[]; id: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className={`bg-mist ${SECTION}`}>
      <Container className="lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-title`} className={`${H2} text-black`}>
            Frequently Asked Questions
          </h2>
          <div className="mt-8 hidden lg:block">
            <EmailCard />
          </div>
        </div>
        <div className="mt-6 sm:mt-8 lg:mt-0">
          <Accordion items={faqs.map((f, i) => ({ id: `${id}-${i}`, title: f.q, content: <p>{f.a}</p> }))} />
          <JsonLd data={faqSchema(faqs)} />
        </div>
      </Container>
    </section>
  );
}
