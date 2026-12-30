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
        <Container className="py-12 sm:py-20 lg:py-24">
          <div className="mb-8 [&_a]:text-white/80 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/60">
            <Breadcrumbs items={[{ name: "Our Team", href: PATH }]} />
          </div>
          <span aria-hidden="true" className="hero-bar block h-1 w-12 rounded-full bg-primary-500" />
          <h1 className="hero-word mt-5 text-5xl leading-none font-bold sm:text-7xl">Our Team</h1>
        </Container>
      </section>

      {/* Dr. Abrar */}
      <section aria-labelledby="lead" className="py-12 sm:py-20 lg:py-28">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="max-lg:order-2">
            <h2 id="lead" className="text-[2.2rem] leading-[1.08] font-bold tracking-[-0.015em] text-black sm:text-5xl">
              {lead.name}
              <span className="mt-2 block text-xl tracking-normal text-primary-600 sm:text-2xl">({lead.title})</span>
            </h2>
            <p className="mt-6 max-w-[68ch] text-[1.0625rem] leading-relaxed text-ink">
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
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-700 underline-offset-4 hover:underline"
            >
              Read more <ArrowUpRight aria-hidden="true" className="size-4" />
            </Ext>
            <dl className="mt-6 border-t border-line">
              {lead.facts.map((f, i) => {
                const Icon = FACT_ICONS[i];
                return (
                  <div key={f.title} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-line py-5 sm:gap-x-6">
                    <Icon aria-hidden="true" className="row-span-2 mt-0.5 size-8 text-primary-600 sm:size-10" strokeWidth={1.5} />
                    <dt className="font-display text-xl font-bold text-black">{f.title}</dt>
                    <dd className="mt-1 leading-relaxed text-ink">{f.text}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="overflow-hidden rounded-2xl bg-primary-600 text-white sm:rounded-3xl lg:sticky lg:top-28 lg:self-start max-lg:mx-auto max-lg:w-full max-lg:max-w-lg">
            <Image
              src={lead.photo}
              alt={`Portrait of ${lead.name}`}
              width={1040}
              height={1300}
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-[4/5] w-full object-cover max-lg:aspect-square max-lg:object-top"
            />
            <div className="p-5 sm:p-7">
              <h3 className="text-xl font-bold">Contact Info:</h3>
              <div className="mt-2 flex flex-wrap gap-x-7 text-[1.0625rem] font-medium">
                <a href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center gap-2.5 underline-offset-4 hover:underline">
                  <Phone aria-hidden="true" className="size-5" />
                  {lead.phone}
                </a>
                <a href={`mailto:${lead.email}`} className="inline-flex min-h-11 items-center gap-2.5 underline-offset-4 hover:underline">
                  <Mail aria-hidden="true" className="size-5" />
                  {lead.email}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section aria-labelledby="team" className="bg-mist py-12 sm:py-20 lg:py-28">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 id="team" className="text-[2.2rem] leading-[1.05] font-bold tracking-[-0.015em] text-balance text-black sm:text-6xl">
              Meet Our <span className="text-primary-600">Incredible Team!</span>
            </h2>
            <p className="max-w-[60ch] text-[1.0625rem] leading-relaxed text-slate sm:text-lg">
              Get to know the dynamic individuals powering our team. Dedicated, skilled, and passionate about our mission, each member brings unique
              expertise to drive our success forward.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-14 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
            {team.map((m) => (
              <li key={m.slug} className="reveal">
                <TeamMemberCard member={m} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <div className="border-t border-line">
        <LeadFormSection card />
      </div>
    </>
  );
}
