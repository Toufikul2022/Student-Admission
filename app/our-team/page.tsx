import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, GraduationCap, Gavel, Mail, Phone, Scale } from "lucide-react";
import { MapleLeaf } from "@/components/home/MapleLeaf";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { lead, team } from "@/content/team";
import { pageMetadata } from "@/lib/seo";

const PATH = "/our-team";

export const metadata = pageMetadata({
  title: "Our Team",
  description:
    "Meet Dr. Muhammad Abrar, Winnipeg-based immigration lawyer, and the team at A&M Canadian Immigration Law Corporation supporting CanEdu Pathway students.",
  path: PATH,
});

const FACT_ICONS = [GraduationCap, Scale, Gavel];

function Ext({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function OurTeamPage() {
  const link = "font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-800";
  return (
    <>
      {/* Opening: Dr. Abrar's studio portrait fades into the black page */}
      <section aria-labelledby="lead" className="relative isolate overflow-hidden bg-black text-white">
        <Container className="relative lg:flex lg:min-h-[46rem] lg:flex-col lg:py-16">
          <div className="relative z-10 pt-6 sm:pt-14 lg:pt-0">
            <div className="mb-4 sm:mb-6 [&_a]:text-white/80 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/60">
              <Breadcrumbs items={[{ name: "Our Team", href: PATH }]} />
            </div>
            <span aria-hidden="true" className="hero-bar block h-1 w-12 rounded-full bg-primary-500" />
            <h1 className="hero-word mt-4 text-3xl leading-none font-bold sm:text-4xl">Our Team</h1>
          </div>

          <div className="team-portrait relative -mx-4 -mt-16 aspect-[6/5] sm:-mx-6 sm:mt-2 sm:aspect-[3/2] lg:absolute lg:inset-y-0 lg:left-[38%] lg:-z-10 lg:mx-0 lg:mt-0 lg:aspect-auto lg:w-[56rem] xl:w-[62rem]">
            <Image src={lead.photo} alt={`Portrait of ${lead.name}`} fill priority sizes="(min-width: 1024px) 1110px, 100vw" className="object-cover object-[46%_top] sm:object-[52%_top]" />
          </div>

          <div className="relative -mt-20 pb-9 sm:-mt-20 sm:pb-16 lg:mt-auto lg:max-w-[36rem] lg:pb-0">
            <h2 id="lead" className="hero-word text-[clamp(2.4rem,11.4vw,2.9rem)] leading-[0.98] font-bold tracking-[-0.02em] text-balance sm:text-7xl lg:text-[5.5rem]" style={{ animationDelay: "120ms" }}>
              {lead.name}
            </h2>
            <p className="mt-2.5 font-display text-lg font-semibold text-white/90 sm:mt-4 sm:text-2xl">({lead.title})</p>
            <h3 className="sr-only">Contact Info:</h3>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:gap-3">
              <a
                href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex min-h-12 sm:min-h-13 items-center justify-center gap-2.5 rounded-full bg-primary-600 px-6 font-semibold whitespace-nowrap transition-colors hover:bg-primary-700"
              >
                <Phone aria-hidden="true" className="size-5" />
                {lead.phone}
              </a>
              <a
                href={`mailto:${lead.email}`}
                className="inline-flex min-h-12 sm:min-h-13 items-center justify-center gap-2.5 rounded-full border border-white/40 bg-black/40 px-6 font-semibold whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <Mail aria-hidden="true" className="size-5" />
                {lead.email}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* About Dr. Abrar */}
      <section aria-label={`About ${lead.name}`} className="py-10 sm:py-20 lg:py-28">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <p className="text-[1.0625rem] leading-[1.7] text-pretty text-ink sm:text-xl sm:leading-[1.75]">
              Dr. Muhammad Abrar is a renowned Winnipeg-based immigration lawyer and Manitoba immigration statistical analyst. He holds a PhD in Law
              from Glasgow University, UK and LLM &amp; LLB from IIUI. He has a book published by Oxford University Press (OUP) on Media Law. He has
              written numerous articles in well-known, scholarly, peer-reviewed, international journals and presented his research on different
              international forums. He is a member of the Canadian Immigration Lawyers Association (CILA), Manitoba Foreign Worker Recruitment
              License Holder (WRAPA), Refugee Lawyer Association (RLA), Law Society of Manitoba (
              <Ext href="https://lawsociety.mb.ca/" className={link}>
                LSMB
              </Ext>
              ), and Canadian Bar Association (
              <Ext href="https://www.cba.org/" className={link}>
                CBA
              </Ext>
              ). Nowadays, he is working on media defamation and immigration at A&amp;M Canadian Immigration Law Corporation. He also has a dream to
              establish and run an orphanage.
            </p>
            <Ext
              href={lead.profileUrl}
              className="group mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-black px-6 font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              Read more <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Ext>
          </div>
          <dl className="self-start border-t-2 border-black">
            {lead.facts.map((f, i) => {
              const Icon = FACT_ICONS[i];
              return (
                <div key={f.title} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-line py-5 last:border-b-0 sm:gap-x-5 sm:py-7">
                  <Icon aria-hidden="true" className="row-span-2 size-8 text-primary-600 sm:size-9" strokeWidth={1.5} />
                  <dt className="font-display text-xl leading-tight font-bold text-black sm:text-2xl">{f.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-slate">{f.text}</dd>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>

      {/* Team: a wall of studio portraits */}
      <section aria-labelledby="team" className="relative isolate overflow-hidden bg-black py-12 text-white sm:py-24 lg:mx-6 lg:mb-6 lg:rounded-[2.5rem] lg:py-28">
        <MapleLeaf className="absolute -top-20 -right-24 -z-10 w-[26rem] rotate-12 text-primary-700/50 sm:-top-40 sm:right-0 sm:w-[44rem]" />
        <Container>
          <h2 id="team" className="max-w-3xl text-[2.9rem] leading-[0.98] font-bold tracking-[-0.02em] text-balance sm:text-7xl lg:text-[5.5rem]">
            Meet Our Incredible Team!
          </h2>
          <p className="mt-5 max-w-[56ch] text-[1.0625rem] leading-relaxed text-white/80 sm:mt-7 sm:text-lg">
            Get to know the dynamic individuals powering our team. Dedicated, skilled, and passionate about our mission, each member brings unique
            expertise to drive our success forward.
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-14 sm:gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
            {team.map((m, i) => (
              <li key={m.slug} className="reveal max-sm:last:odd:col-span-2">
                <TeamMemberCard
                  member={m}
                  // An odd last card would sit alone on phones, so it gets the full row
                  wideOnPhone={i === team.length - 1 && team.length % 2 === 1}
                  previous={team[(i + team.length - 1) % team.length]}
                  next={team[(i + 1) % team.length]}
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LeadFormSection card />
    </>
  );
}
