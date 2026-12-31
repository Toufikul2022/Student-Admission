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
      <section className="relative isolate overflow-hidden bg-black text-white">
        <MapleLeaf className="absolute -top-10 -right-36 -z-10 w-72 rotate-12 text-primary-600 sm:-top-24 sm:-right-24 sm:w-[32rem] lg:-top-44 lg:right-[4%] lg:w-[38rem]" />
        <Container className="py-12 sm:py-20 lg:py-28">
          <div className="mb-6 sm:mb-8 [&_a]:text-white/80 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/60">
            <Breadcrumbs items={[{ name: "Our Team", href: PATH }]} />
          </div>
          <span aria-hidden="true" className="hero-bar block h-1 w-12 rounded-full bg-primary-500" />
          <h1 className="hero-word mt-5 text-5xl leading-none font-bold tracking-[-0.02em] sm:text-7xl lg:text-8xl">Our Team</h1>
        </Container>
      </section>

      {/* Dr. Abrar */}
      <section aria-labelledby="lead" className="py-10 sm:py-20 lg:py-28">
        <Container className="grid gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-black sm:aspect-[4/3] sm:rounded-[2rem] lg:aspect-[4/5]">
              <Image
                src={lead.photo}
                alt={`Portrait of ${lead.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 900px, 150vw"
                className="object-cover object-[53%_top]"
              />
            </div>
          </div>
          <div>
            <h2 id="lead" className="text-[2.4rem] leading-[1] font-bold tracking-[-0.02em] text-balance text-black sm:text-6xl lg:text-7xl">
              {lead.name}
            </h2>
            <p className="mt-2 font-display text-xl font-semibold text-primary-600 sm:mt-3 sm:text-2xl">({lead.title})</p>
            <h3 className="sr-only">Contact Info:</h3>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-primary-600 px-6 font-semibold whitespace-nowrap text-white transition-colors hover:bg-primary-700"
              >
                <Phone aria-hidden="true" className="size-5" />
                {lead.phone}
              </a>
              <a
                href={`mailto:${lead.email}`}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-black px-6 font-semibold whitespace-nowrap text-black transition-colors hover:bg-black hover:text-white"
              >
                <Mail aria-hidden="true" className="size-5" />
                {lead.email}
              </a>
            </div>
            <p className="mt-7 text-[1.0625rem] leading-[1.7] text-pretty text-ink sm:mt-10 sm:text-lg sm:leading-[1.75]">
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
              className="group mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-700 underline-offset-4 hover:underline"
            >
              Read more <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Ext>
            <dl className="mt-5 border-t-2 border-black sm:mt-8">
              {lead.facts.map((f, i) => {
                const Icon = FACT_ICONS[i];
                return (
                  <div key={f.title} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-line py-5 sm:gap-x-5 sm:py-6">
                    <Icon aria-hidden="true" className="row-span-2 size-8 text-primary-600 sm:size-9" strokeWidth={1.5} />
                    <dt className="font-display text-xl leading-tight font-bold text-black sm:text-2xl">{f.title}</dt>
                    <dd className="mt-1.5 leading-relaxed text-slate">{f.text}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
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
