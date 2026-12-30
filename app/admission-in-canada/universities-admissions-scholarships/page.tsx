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
function ReadMore({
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

const INTAKE_STYLE = ["bg-primary-600 text-white", "bg-black text-white", "bg-white text-black"];
const INTAKE_MONTHS = ["Sep Oct Nov Dec", "Jan Feb Mar Apr", "May Jun Jul Aug"];
/** Tile map of Canada: [column, row] in an 8 × 3 grid */
const MAP: Record<string, { code: string; at: [number, number] }> = {
  "british-columbia": { code: "BC", at: [1, 2] },
  alberta: { code: "AB", at: [2, 2] },
  saskatchewan: { code: "SK", at: [3, 2] },
  manitoba: { code: "MB", at: [4, 2] },
  ontario: { code: "ON", at: [5, 2] },
  quebec: { code: "QC", at: [6, 2] },
  "new-brunswick": { code: "NB", at: [7, 2] },
  "prince-edward-island": { code: "PE", at: [8, 2] },
  "nova-scotia": { code: "NS", at: [8, 3] },
  "newfoundland-and-labrador": { code: "NL", at: [8, 1] },
};

/** End of the world-rank scale beside the table */
const SCALE_END = 250;

const WHY_ICONS = [BadgeCheck, FlaskConical, BriefcaseBusiness, CalendarClock, Users];

function Requirements({ id, title, items, red = false }: { id: string; title: string; items: g.Item[]; red?: boolean }) {
  return (
    <div className={`rounded-2xl p-5 sm:rounded-[2rem] sm:p-10 ${red ? "bg-primary-700 text-white" : "bg-white text-ink"}`}>
      <h3 className={`text-[1.75rem] leading-tight font-bold sm:text-4xl ${red ? "" : "text-black"}`}>{title}</h3>
      <ul className={`mt-3 sm:mt-6 ${red ? "*:border-white/25" : "*:border-line"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="border-t py-3.5 last:pb-0 sm:py-5">
            <PhoneDisclosure
              titleId={`${id}-${i}`}
              dark={red}
              header={
                <h4 id={`${id}-${i}`} className={`font-display text-xl leading-snug font-semibold ${red ? "" : "text-black"}`}>
                  {it.label}
                </h4>
              }
              panelClassName={`mt-1.5 leading-relaxed ${red ? `text-white/90 [&_strong]:text-white ${LINKS_DARK}` : `[&_strong]:text-black ${LINKS}`}`}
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

function UniversityCard({ u, wide }: { u: g.University; wide: boolean }) {
  return (
    <article className={`rounded-2xl bg-mist p-5 sm:rounded-3xl sm:p-8 ${wide ? "lg:col-span-2" : ""}`}>
      <PhoneDisclosure
        titleId={u.id}
        onGrey
        header={
          <h4 id={u.id} className="font-display text-[1.4rem] leading-tight font-bold text-black sm:text-[2rem]">
            {u.name}
          </h4>
        }
        summary={
          <p className={`mt-2 max-w-[70ch] leading-relaxed text-ink sm:text-[1.0625rem] ${LINKS}`}>
            <R text={u.about} />
          </p>
        }
        panelClassName={`mt-4 grid gap-4 border-t border-line pt-4 text-[0.95rem] leading-relaxed text-ink sm:mt-5 sm:pt-5 sm:text-base [&_strong]:text-black ${wide ? "lg:grid-cols-2 lg:gap-12" : ""} ${LINKS}`}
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
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
        <h3 className="text-[2.4rem] leading-[0.95] font-bold tracking-[-0.02em] text-balance text-primary-600 sm:text-7xl lg:text-[5.5rem]">{p.name}</h3>
        <p className="max-w-[66ch] leading-relaxed text-ink sm:text-lg">
          <R text={first} />
        </p>
      </div>
      {rest.length > 0 && (
        <div className="mt-4 sm:mt-10">
          <ReadMore id={`more-${p.id}`} label={`Read more about ${p.name}`} className="grid gap-4 text-slate sm:gap-6 lg:grid-cols-3 lg:gap-10">
            {rest.map((t, i) => (
              <p key={i}>
                <R text={t} />
              </p>
            ))}
          </ReadMore>
        </div>
      )}
      <div className="mt-6 grid gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-2">
        {p.universities.map((u, i) => (
          // An odd last card takes the full row
          <UniversityCard key={u.id} u={u} wide={i === p.universities.length - 1 && i % 2 === 0} />
        ))}
      </div>
      <div className="mt-3 space-y-3 empty:hidden sm:mt-5">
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
  const [leadFirst, leadRest] = String(lead[0]).split(/(?<=\.) /, 2);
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
          <p className="max-w-6xl font-display text-[1.9rem] leading-[1.1] font-bold tracking-[-0.015em] text-balance text-black sm:text-6xl sm:leading-[1.04]">
            {leadFirst}
          </p>
          <p className="mt-4 max-w-[68ch] text-[1.0625rem] leading-relaxed text-pretty text-ink sm:mt-8 sm:text-[1.35rem] sm:leading-[1.55]">{leadRest}</p>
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
            <p className="max-w-[62ch] leading-relaxed sm:text-[1.0625rem] text-ink">
              <R text={intakeLead} />
            </p>
          </div>
          <dl className="mt-8 grid gap-2.5 sm:mt-12 md:grid-cols-3 md:gap-0 md:overflow-hidden md:rounded-[2rem]">
            {g.intakes.map(([name, term, note], i) => (
              <div key={name} className={`flex flex-col overflow-hidden rounded-2xl md:rounded-none ${INTAKE_STYLE[i]}`}>
                <dt className="flex items-baseline justify-between gap-3 px-5 pt-5 md:block md:px-8 md:pt-9">
                  <span className="font-display text-4xl leading-none font-bold md:text-6xl lg:text-7xl">{name}</span>
                  <span className="font-semibold md:mt-4 md:block md:text-lg">
                    <span className="sr-only">Academic term: </span>
                    {term}
                  </span>
                </dt>
                <dd className="mt-2.5 px-5 pb-5 leading-relaxed md:mt-3 md:min-h-32 md:px-8 md:pb-8">{note}</dd>
                {/* The months this term covers; side by side the three blocks read as one academic year */}
                <div aria-hidden="true" className={`mt-auto grid grid-cols-4 border-t text-center text-sm font-semibold ${i < 2 ? "border-white/25 *:border-white/25" : "border-line *:border-line"}`}>
                  {INTAKE_MONTHS[i].split(" ").map((m) => (
                    <span key={m} className="border-l py-2.5 first:border-l-0 md:py-4">
                      {m}
                    </span>
                  ))}
                </div>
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
              <p className="max-w-[62ch] leading-relaxed sm:text-[1.0625rem] text-white/80">
                <R text={g.permitIntroText[0]} />
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-2">
              <Requirements id="admission" title="University admission" items={g.admissionItems} />
              <Requirements id="permit" title="Canadian study permit" items={g.permitItems} red />
            </div>
            <p className="mt-7 flex max-w-[80ch] gap-3 leading-relaxed text-white sm:text-lg lg:mt-12">
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-500 sm:mt-1" />
              <span>
                <R text={g.permitText[0]} />
              </span>
            </p>
          </Container>
        </div>
      </section>

      {/* Top 10 */}
      <section aria-labelledby="top-10" className={SECTION}>
        <Container>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
            <h2 id="top-10" className={`${H2} text-black`}>
              Canada’s Top 10 Universities
            </h2>
            <p className={`max-w-[62ch] leading-relaxed sm:text-[1.0625rem] text-ink ${LINKS}`}>
              <R text={g.rankingsText[0]} />
            </p>
          </div>
          <table className="mt-7 w-full border-collapse text-left sm:mt-12">
            <caption className="sr-only">The ten highest-ranked Canadian universities in the QS World University Rankings 2027</caption>
            <thead>
              <tr className="border-b-2 border-black align-bottom text-sm font-semibold text-slate">
                <th scope="col" className="w-12 pb-3 sm:w-28">
                  <span className="max-sm:sr-only">Canadian rank</span>
                  <span aria-hidden="true" className="sm:hidden">Rank</span>
                </th>
                <th scope="col" className="pb-3">University</th>
                <th scope="col" className="pb-3 max-sm:sr-only sm:w-44">Province</th>
                <td aria-hidden="true" className="hidden w-[28%] pr-10 pb-3 lg:table-cell">
                  <span className="flex justify-between">
                    <span>1</span>
                    <span>{SCALE_END}</span>
                  </span>
                </td>
                <th scope="col" className="w-20 pb-3 text-right sm:w-40">QS world rank (2027)</th>
              </tr>
            </thead>
            <tbody>
              {g.topTen.map(([rank, name, province, qs]) => {
                const at = `${(Number(qs.replace("=", "")) / SCALE_END) * 100}%`;
                return (
                  <tr key={rank} className="group relative border-b border-line transition-colors hover:bg-primary-50">
                    <td className="py-3 font-display text-3xl font-bold text-primary-600 tabular-nums sm:py-4 sm:text-5xl sm:leading-none">
                      {rank}
                      {/* Phones and tablets: the row line itself is the 1–250 scale */}
                      <span aria-hidden="true" className="absolute -bottom-px left-0 h-0.5 bg-primary-600 lg:hidden" style={{ width: at }}>
                        <span className="absolute top-1/2 right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-600" />
                      </span>
                    </td>
                    <th scope="row" className="py-3 pr-3 font-display text-lg leading-tight font-semibold text-black sm:text-[1.75rem]">
                      {name}
                      <span aria-hidden="true" className="mt-0.5 block font-sans text-sm font-normal tracking-normal text-slate sm:hidden">
                        {province}
                      </span>
                    </th>
                    <td className="py-3 pr-3 text-slate max-sm:sr-only sm:text-[1.0625rem]">{province}</td>
                    {/* Where the university sits among the world's top 250 */}
                    <td aria-hidden="true" className="hidden pr-10 lg:table-cell">
                      <span className="relative block h-0.5 bg-cloud group-hover:bg-primary-200">
                        <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-600" style={{ left: at }} />
                      </span>
                    </td>
                    <td className="py-3 text-right font-display text-xl font-semibold text-black tabular-nums sm:text-[1.75rem]">{qs}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="mt-6 sm:mt-10">
            <Note>
              <R text={g.rankingsText[1]} />
            </Note>
          </div>
        </Container>
      </section>

      {/* Why Canada */}
      <section aria-labelledby="why" className={`overflow-x-clip bg-mist ${SECTION}`}>
        <Container>
          <h2 id="why" className={`${H2} text-black`}>
            Why Study in Canada?
          </h2>
          <ul className="mt-5 sm:mt-12 sm:border-t-2 sm:border-black">
            {g.whyItems.map((it, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <li key={it.label} className="group grid gap-1.5 border-b border-line py-4 sm:py-7 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-8">
                  <PhoneDisclosure
                    titleId={`why-${i}`}
                    onGrey
                    header={
                      <h3
                        id={`why-${i}`}
                        className="flex items-center gap-3 text-[1.35rem] leading-tight font-bold text-black transition-colors group-hover:text-primary-700 sm:gap-6 sm:text-[2.25rem]"
                      >
                        <Icon aria-hidden="true" className="size-7 shrink-0 text-primary-600 sm:size-11" strokeWidth={1.5} />
                        {it.label}
                      </h3>
                    }
                  >
                    <p className="max-w-[62ch] leading-relaxed text-ink sm:text-[1.0625rem]">
                      <R text={it.text} />
                    </p>
                  </PhoneDisclosure>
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
            <p className="max-w-[62ch] leading-relaxed sm:text-[1.0625rem] text-ink">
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
      <section aria-labelledby="universities" className="py-10 max-lg:border-t max-lg:border-line sm:py-20 lg:pt-6 lg:pb-28">
        <Container>
          <ProvinceExplorer
            heading={
              <h2 id="universities" className={`${H2} text-black lg:text-6xl lg:text-white`}>
                Leading Universities by Province
              </h2>
            }
            description={
              <p className="mt-4 max-w-[80ch] leading-relaxed text-ink sm:text-[1.0625rem] lg:mt-0 lg:pt-8 lg:text-base lg:leading-relaxed lg:text-white/80">
                <R text={g.provincesIntroText[0]} />
              </p>
            }
            panels={g.provinces.map((p) => ({ id: p.id, name: p.name, ...MAP[p.id], content: <ProvincePanel p={p} /> }))}
          />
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
            <ReadMore id="more-plan" label="How CanEdu helps" dark className="space-y-4">
              <p>
                <R text={planHelp} />
              </p>
              <p>
                <R text={planCompare} />
              </p>
            </ReadMore>
          </div>
          <p className="mt-6 text-lg font-bold sm:mt-12 sm:text-xl">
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
