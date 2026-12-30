import type { ReactNode } from "react";
import { BadgeCheck, BriefcaseBusiness, CalendarClock, FlaskConical, Info, Users } from "lucide-react";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { ProvinceExplorer } from "@/components/guide/ProvinceExplorer";
import { MapleLeaf } from "@/components/home/MapleLeaf";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GuideContentsButton } from "@/components/ui/GuideContentsButton";
import { PhoneDisclosure } from "@/components/ui/PhoneDisclosure";
import { PhotoHero } from "@/components/ui/PhotoHero";
import * as g from "@/content/universities-guide";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/admission-in-canada/universities-admissions-scholarships";
const TITLE = "Studying in Canada: Universities, Admissions and Scholarships";
const DESCRIPTION =
  "Canadian university intakes, admission and study permit requirements, the QS 2027 top 10, scholarships and graduate funding, and leading universities in all ten provinces.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: "article" });

const H2 = "text-[2rem] leading-[1.08] font-bold tracking-[-0.015em] text-balance sm:text-5xl";
const SECTION = "py-10 sm:py-20 lg:py-28";

/** Rich text from the content file. Dollar amounts are set in bold so they can be scanned. */
function R({ text, amounts = false }: { text: g.Rich; amounts?: boolean }) {
  return text.map((part, i): ReactNode => {
    if (typeof part !== "string")
      return (
        <a key={i} href={part[1]} target="_blank" rel="noopener noreferrer">
          {part[0]}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    if (!amounts) return part;
    return part.split(/(\$[\d,]*\d(?:–\$?[\d,]*\d)?)/).map((s, j) => (j % 2 ? <strong key={j}>{s}</strong> : s));
  });
}

const LINKS = "[&_a]:font-semibold [&_a]:text-primary-700 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary-800";
const LINKS_DARK = "[&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4";

function Note({ children }: { children: ReactNode }) {
  return (
    <p className={`flex gap-3 rounded-2xl bg-primary-50 p-4 leading-relaxed text-ink sm:p-6 sm:text-[1.0625rem] ${LINKS}`}>
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
      <span>{children}</span>
    </p>
  );
}

/** Phones: supporting paragraphs open on tap. Larger screens: always shown, no button. */
function ReadMore({ id, label, className = "", children }: { id: string; label: string; className?: string; children: ReactNode }) {
  return (
    <div className="max-sm:rounded-2xl max-sm:border max-sm:border-line max-sm:bg-white max-sm:p-5">
      <PhoneDisclosure
        titleId={id}
        headerClassName="sm:hidden"
        header={
          <p id={id} className="font-semibold text-black">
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

const INTAKE_STYLE = ["bg-primary-600 text-white", "bg-black text-white", "bg-cloud text-black"];
const WHY_ICONS = [BadgeCheck, FlaskConical, BriefcaseBusiness, CalendarClock, Users];

function Requirements({ id, title, items }: { id: string; title: string; items: g.Item[] }) {
  return (
    <div>
      <h3 className="text-2xl font-bold sm:text-[2rem]">{title}</h3>
      <ul className="mt-4 border-t-2 border-primary-600 sm:mt-6">
        {items.map((it, i) => (
          <li key={it.label} className="border-b border-white/20 py-4 last:border-b-0 sm:py-5">
            <PhoneDisclosure
              titleId={`${id}-${i}`}
              dark
              header={
                <h4 id={`${id}-${i}`} className="font-display text-xl leading-snug font-semibold">
                  {it.label}
                </h4>
              }
              panelClassName={`mt-2 leading-relaxed text-white/80 [&_strong]:text-white ${LINKS_DARK}`}
            >
              <p>
                <R text={it.text} amounts />
              </p>
            </PhoneDisclosure>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UniversityCard({ u }: { u: g.University }) {
  return (
    <article className="rounded-2xl bg-mist p-5 sm:rounded-3xl sm:p-8">
      <PhoneDisclosure
        titleId={u.id}
        onGrey
        header={
          <h4 id={u.id} className="font-display text-[1.4rem] leading-tight font-bold text-black sm:text-[1.75rem]">
            {u.name}
          </h4>
        }
        summary={
          <p className={`mt-2 max-w-[70ch] leading-relaxed text-ink sm:text-[1.0625rem] ${LINKS}`}>
            <R text={u.about} />
          </p>
        }
        panelClassName={`mt-4 grid gap-4 border-t border-line pt-4 text-[0.95rem] leading-relaxed text-ink sm:mt-5 sm:pt-5 sm:text-base xl:grid-cols-2 xl:gap-10 [&_strong]:text-black ${LINKS}`}
      >
        <div>
          <h5 className="font-semibold text-primary-700">Programs to explore</h5>
          <p className="mt-1">
            <R text={u.programs} />
          </p>
        </div>
        <div>
          <h5 className="font-semibold text-primary-700">Scholarships and graduate funding</h5>
          <p className="mt-1">
            <R text={u.funding} amounts />
          </p>
        </div>
      </PhoneDisclosure>
    </article>
  );
}

function ProvincePanel({ p }: { p: g.Province }) {
  const [first, ...rest] = p.intro;
  return (
    <>
      <h3 className="text-[2rem] leading-none font-bold text-black sm:text-5xl">{p.name}</h3>
      <p className="mt-4 max-w-[70ch] leading-relaxed text-ink sm:mt-6 sm:text-lg">
        <R text={first} />
      </p>
      {rest.length > 0 && (
        <div className="mt-4">
          <ReadMore id={`more-${p.id}`} label={`Read more about ${p.name}`} className="max-w-[74ch] space-y-4 text-slate">
            {rest.map((t, i) => (
              <p key={i}>
                <R text={t} />
              </p>
            ))}
          </ReadMore>
        </div>
      )}
      <div className="mt-7 space-y-3 sm:mt-10 sm:space-y-5">
        {p.universities.map((u) => (
          <UniversityCard key={u.id} u={u} />
        ))}
        {p.outro.map((t, i) => (
          <Note key={i}>
            <R text={t} />
          </Note>
        ))}
      </div>
    </>
  );
}

export default function UniversitiesGuidePage() {
  const [lead, ...intro] = g.introText;
  const [intakeLead, prepLead, ...prep] = g.intakesText;
  const [planLead, planHelp, planCompare, planCta] = g.planText;
  return (
    <>
      <JsonLd data={articleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, datePublished: "2026-12-30", dateModified: "2026-12-30" })} />
      <PhotoHero
        src="/images/pages/study-guides-d77b7f5b.webp"
        alt="Three smiling students with backpacks and Canadian flags on a tree-lined campus path"
        title={TITLE}
        crumbs={[
          { name: "Admission in Canada", href: "/admission-in-canada" },
          { name: "Universities, Admissions and Scholarships", href: PATH },
        ]}
        cta={{ label: "Explore universities", href: "#universities" }}
        imageClassName="object-[center_30%]"
      />

      {/* Introduction */}
      <section id="introduction" aria-label="Introduction" className={SECTION}>
        <Container>
          <p className="max-w-5xl font-display text-[1.4rem] leading-snug font-semibold text-pretty text-black sm:text-[2.4rem] sm:leading-[1.2]">
            <R text={lead} />
          </p>
          <div className="mt-6 border-black sm:mt-12 sm:border-t-2 sm:pt-8">
            <ReadMore
              id="more-intro"
              label="Read the full introduction"
              className="gap-16 text-ink sm:text-[1.0625rem] lg:columns-2 [&>p]:mb-4 [&>p]:break-inside-avoid sm:[&>p]:mb-5 max-sm:[&>p:last-child]:mb-0"
            >
              {intro.map((t, i) => (
                <p key={i}>
                  <R text={t} />
                </p>
              ))}
            </ReadMore>
          </div>
        </Container>
      </section>

      {/* Intakes: the academic year as one bar */}
      <section aria-labelledby="intakes" className={`bg-mist ${SECTION}`}>
        <Container>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
            <h2 id="intakes" className={`${H2} text-black`}>
              Academic Intakes in Canada
            </h2>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink">
              <R text={intakeLead} />
            </p>
          </div>
          <dl className="mt-8 grid gap-3 sm:mt-12 md:grid-cols-3 md:gap-0 md:overflow-hidden md:rounded-3xl">
            {g.intakes.map(([name, term, note], i) => (
              <div key={name} className={`flex flex-col rounded-2xl p-5 md:rounded-none md:p-8 ${INTAKE_STYLE[i]}`}>
                <dt className="flex items-baseline justify-between gap-3 md:block">
                  <span className="font-display text-3xl font-bold sm:text-5xl">{name}</span>
                  <span className="font-semibold md:mt-3 md:block md:text-lg">
                    <span className="sr-only">Academic term: </span>
                    {term}
                  </span>
                </dt>
                <dd className="mt-3 leading-relaxed md:mt-10">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 grid gap-5 sm:mt-10 sm:gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <p className="font-display text-xl leading-snug font-semibold text-pretty text-black sm:text-[1.75rem]">
              <R text={prepLead} />
            </p>
            <ReadMore id="more-prep" label="Read more about preparing" className="space-y-4 text-ink sm:text-[1.0625rem]">
              {prep.map((t, i) => (
                <p key={i}>
                  <R text={t} />
                </p>
              ))}
            </ReadMore>
          </div>
        </Container>
      </section>

      {/* Requirements */}
      <section aria-labelledby="requirements" className="bg-white lg:py-6">
        <div className={`relative isolate overflow-hidden bg-black text-white lg:mx-6 lg:rounded-[2.5rem] ${SECTION}`}>
          <MapleLeaf className="absolute -top-24 -right-40 -z-10 w-[36rem] rotate-12 text-white/[0.04] sm:w-[52rem]" />
          <Container>
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
              <h2 id="requirements" className={H2}>
                Admission and Study Permit Requirements
              </h2>
              <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-white/80">
                <R text={g.permitIntroText[0]} />
              </p>
            </div>
            <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
              <Requirements id="admission" title="University admission" items={g.admissionItems} />
              <Requirements id="permit" title="Canadian study permit" items={g.permitItems} />
            </div>
            <p className="mt-8 flex gap-3 rounded-2xl bg-white p-5 leading-relaxed text-ink sm:p-7 sm:text-lg lg:mt-12">
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600 sm:mt-1" />
              <span>
                <R text={g.permitText[0]} />
              </span>
            </p>
          </Container>
        </div>
      </section>

      {/* Top 10 */}
      <section aria-labelledby="top-10" className={SECTION}>
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="top-10" className={`${H2} text-black`}>
              Canada’s Top 10 Universities
            </h2>
            <p className={`mt-5 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink ${LINKS}`}>
              <R text={g.rankingsText[0]} />
            </p>
          </div>
          <div>
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">The ten highest-ranked Canadian universities in the QS World University Rankings 2027</caption>
              <thead>
                <tr className="border-b-2 border-black align-bottom text-sm font-semibold text-slate">
                  <th scope="col" className="w-12 pb-3 sm:w-24">
                    <span className="max-sm:sr-only">Canadian rank</span>
                    <span aria-hidden="true" className="sm:hidden">Rank</span>
                  </th>
                  <th scope="col" className="pb-3">University</th>
                  <th scope="col" className="pb-3 max-sm:sr-only">Province</th>
                  <th scope="col" className="w-20 pb-3 text-right sm:w-36">QS world rank (2027)</th>
                </tr>
              </thead>
              <tbody>
                {g.topTen.map(([rank, name, province, qs]) => (
                  <tr key={rank} className="border-b border-line transition-colors hover:bg-primary-50">
                    <td className="py-3 font-display text-3xl font-bold text-primary-600 tabular-nums sm:py-4 sm:text-[2.5rem] sm:leading-none">{rank}</td>
                    <th scope="row" className="py-3 pr-3 font-display text-lg leading-tight font-semibold text-black sm:text-2xl">
                      {name}
                      <span aria-hidden="true" className="mt-0.5 block font-sans text-sm font-normal tracking-normal text-slate sm:hidden">
                        {province}
                      </span>
                    </th>
                    <td className="py-3 pr-3 text-slate max-sm:sr-only">{province}</td>
                    <td className="py-3 text-right text-lg font-semibold text-black tabular-nums sm:text-xl">{qs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-8">
              <Note>
                <R text={g.rankingsText[1]} />
              </Note>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Canada */}
      <section aria-labelledby="why" className={`bg-mist ${SECTION}`}>
        <Container>
          <h2 id="why" className={`${H2} text-black`}>
            Why Study in Canada?
          </h2>
          <ul className="mt-7 grid gap-3 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-6 max-sm:gap-2.5">
            {g.whyItems.map((it, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <li key={it.label} className={`rounded-2xl bg-white p-4 sm:rounded-3xl sm:p-8 md:last:col-span-2 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                  <div className="flex items-center gap-3 sm:block">
                    <Icon aria-hidden="true" className="size-7 shrink-0 text-primary-600 sm:size-9" strokeWidth={1.5} />
                    <h3 className="text-[1.3rem] leading-tight font-bold text-black sm:mt-5 sm:text-[1.6rem]">{it.label}</h3>
                  </div>
                  <p className="mt-2 leading-relaxed text-ink">
                    <R text={it.text} />
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="mt-7 max-w-[80ch] text-[1.0625rem] leading-relaxed font-medium text-black sm:mt-10 sm:text-lg">
            <R text={g.whyText[0]} />
          </p>
        </Container>
      </section>

      {/* Funding */}
      <section aria-labelledby="scholarships" className={SECTION}>
        <Container>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
            <h2 id="scholarships" className={`${H2} text-black`}>
              Scholarships and Graduate Funding
            </h2>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink">
              <R text={g.fundingText[0]} />
            </p>
          </div>
          <ul className="mt-8 grid border-t-2 border-black sm:mt-12 lg:grid-cols-2 lg:gap-x-16">
            {g.fundingItems.map((it) => (
              <li key={it.label} className="border-b border-line py-4 sm:py-8">
                <h3 className="text-[1.25rem] leading-tight font-bold text-black sm:text-[1.75rem] sm:text-balance">{it.label}</h3>
                <p className={`mt-1.5 leading-relaxed text-ink sm:mt-3 sm:text-[1.0625rem] [&_strong]:text-primary-700 ${LINKS}`}>
                  <R text={it.text} amounts />
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 sm:mt-10">
            <Note>
              <R text={g.fundingText[1]} />
            </Note>
          </div>
        </Container>
      </section>

      {/* Universities by province */}
      <section aria-labelledby="universities" className="border-t border-line py-12 sm:py-20 lg:py-28">
        <Container>
          <div className="mb-6 grid gap-5 sm:mb-14 lg:grid-cols-2 lg:gap-16">
            <h2 id="universities" className={`${H2} text-black`}>
              Leading Universities by Province
            </h2>
            <p className="max-w-[66ch] text-[1.0625rem] leading-relaxed text-ink">
              <R text={g.provincesIntroText[0]} />
            </p>
          </div>
          <ProvinceExplorer panels={g.provinces.map((p) => ({ id: p.id, name: p.name, content: <ProvincePanel p={p} /> }))} />
        </Container>
      </section>

      {/* CanEdu */}
      <section aria-labelledby="plan" className="px-4 pb-12 sm:px-6 sm:pb-20">
        <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-3xl bg-primary-700 px-5 py-9 text-white sm:px-12 sm:py-16 lg:rounded-[2.5rem] lg:px-20 lg:py-20">
          <MapleLeaf className="absolute -right-28 -bottom-40 -z-10 w-[34rem] rotate-12 text-primary-800/60" />
          <h2 id="plan" className={`${H2} max-w-3xl`}>
            Plan Your Studies with CanEdu Pathway
          </h2>
          <div className={`mt-6 grid gap-4 text-[1.0625rem] leading-relaxed text-white/90 sm:mt-10 lg:grid-cols-2 lg:gap-16 ${LINKS_DARK}`}>
            <p className="font-display text-xl leading-snug font-semibold text-pretty text-white sm:text-[1.75rem]">
              <R text={planLead} />
            </p>
            <div className="space-y-4">
              <p>
                <R text={planHelp} />
              </p>
              <p>
                <R text={planCompare} />
              </p>
            </div>
          </div>
          <p className="mt-8 text-lg font-bold sm:mt-12 sm:text-xl">
            <R text={planCta} />
          </p>
          <Button href="/contact" variant="white" size="lg" className="mt-4 w-full sm:w-auto">
            Speak to an Advisor
          </Button>
        </div>
      </section>

      <GuideContentsButton
        watchId="introduction"
        items={[
          ["introduction", "Introduction"],
          ["intakes", "Academic Intakes in Canada"],
          ["requirements", "Admission and Study Permit Requirements"],
          ["top-10", "Canada’s Top 10 Universities"],
          ["why", "Why Study in Canada?"],
          ["scholarships", "Scholarships and Graduate Funding"],
          ["universities", "Leading Universities by Province"],
          ["plan", "Plan Your Studies with CanEdu Pathway"],
        ]}
      />
      <LeadFormSection card />
    </>
  );
}
