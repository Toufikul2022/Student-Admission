import type { ReactNode } from "react";
import {
  BriefcaseBusiness,
  CalendarRange,
  Cpu,
  GraduationCap,
  HardHat,
  HeartPulse,
  Info,
  Landmark,
  MapPinned,
  Scale,
  ShieldCheck,
  Sprout,
  Target,
  TrendingUp,
  Factory,
} from "lucide-react";
import { PhotoHero } from "@/components/ui/PhotoHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/home/Faq";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { DataTable } from "@/components/charts/DataTables";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/pr-targeted-study-program";
const TITLE = "PR-Targeted Study Programs in Canada";
const DESCRIPTION =
  "How to choose a Canadian study program with your future in mind: PGWP eligibility, program length, in-demand fields, provincial priorities and pathways to permanent residence.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: "article" });

const COLORS = ["#B8387F", "#8DB63C", "#3B7DDD", "#F5A02E", "#1AA08C", "#1A9DB8", "#F28C3C", "#E6B800", "#6C84CC", "#9B59B6"];

function Section({ id, title, children, grey }: { id: string; title: string; children: ReactNode; grey?: boolean }) {
  return (
    <section aria-labelledby={id} className={grey ? "bg-mist py-12 sm:py-20" : "py-12 sm:py-20"}>
      <Container className="max-w-5xl">
        <SectionHeading id={id} title={title} underline />
        <div className="prose-guide">{children}</div>
      </Container>
    </section>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="not-prose mt-6 flex gap-3 rounded-xl border-l-4 border-primary-600 bg-white p-4 text-[0.95rem] leading-relaxed text-ink shadow-card sm:text-base">
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
      <span>{children}</span>
    </p>
  );
}

const steps = [
  {
    icon: Target,
    title: "Identify Your Career Goals",
    body: "Determine which occupations your intended study program can prepare you for. Consider the educational qualifications, skills, work experience and professional requirements associated with your chosen career.",
  },
  {
    icon: TrendingUp,
    title: "Understand Canada's Labour Market",
    body: "Compare employment prospects, wages and job opportunities across provinces. Consider occupations expected to experience long-term labour shortages, particularly in health care, education, social services and skilled trades.",
  },
  {
    icon: ShieldCheck,
    title: "Choose a PGWP-Eligible Program",
    body: "Ensure that your chosen institution and study program meet the applicable post-graduation work permit (PGWP) requirements. According to IRCC, eligible fields of study are linked to certain jobs in long-term shortage in Canada. Graduates of bachelor's, master's and doctoral degree programs are exempt from the field-of-study requirement but must meet other applicable eligibility requirements.",
  },
  {
    icon: MapPinned,
    title: "Align Your Education with Provincial Immigration Priorities",
    body: "Select a province where your education, skills and future work experience can contribute to the local economy. Each province has different workforce needs, immigration priorities, eligibility requirements and annual nomination allocations.",
  },
  {
    icon: Scale,
    title: "Understand Professional Licensing Requirements",
    body: "Certain professions require a licence, certification or registration with a provincial regulatory authority before graduates can practise. This is particularly important in medicine, nursing, engineering, psychology, teaching and certain skilled trades. Consider any additional examinations, supervised training, costs and time required to enter your profession.",
  },
  {
    icon: GraduationCap,
    title: "Plan Beyond Graduation",
    body: "Choose a program that provides recognized qualifications, practical skills and realistic employment opportunities. A carefully planned education can help you gain relevant Canadian work experience and potentially meet the eligibility requirements for permanent residence after graduation.",
  },
];

const pgwpLengths: [string, string, string][] = [
  ["Bachelor's degree", "Typically three to four years", "A qualifying degree program of at least two years may support a three-year PGWP; it can also provide a foundation for professional careers."],
  ["Master's degree", "Often one to two years", "An eligible master's degree of at least eight months (or 900 hours in Quebec) may qualify for a three-year PGWP even if the program is less than two years."],
  ["Doctoral degree", "", "A qualifying program of at least two years may support a three-year PGWP. Research experience may also be relevant to future immigration opportunities."],
  ["College diploma", "Two years", "A qualifying program may lead to a three-year PGWP. A certificate or diploma of at least eight months but less than two years may instead support a permit up to the program's length."],
  ["Trades and vocational training", "", "Eligible programs may offer practical career preparation, but the exact program, training requirements and provincial certification requirements must be confirmed."],
];

const sectors = [
  { icon: HeartPulse, label: "Health care" },
  { icon: HardHat, label: "Skilled trades, transportation and equipment operations" },
  { icon: Landmark, label: "Education, law, social and community services" },
  { icon: Factory, label: "Manufacturing and utilities" },
  { icon: Sprout, label: "Agriculture and natural resources" },
  { icon: Cpu, label: "Natural and applied sciences" },
];

const faqs = [
  {
    q: "What are the basic requirements for a PGWP?",
    a: "Generally, complete a qualifying program, maintain full-time studies (part-time is allowed in the final semester), apply within 180 days of confirmation of completion and meet applicable language, field-of-study and in-person study requirements.",
  },
  {
    q: "Can I change my institution or program after receiving my study permit?",
    a: "Changing programs within the same institution may be possible if you continue meeting your permit conditions. To transfer to a different post-secondary DLI, you generally need to apply for a new study permit and obtain approval before starting there, subject to limited exceptions.",
  },
  {
    q: "Can I complete my program online and still qualify for a PGWP?",
    a: "Under the rules applicable from September 1, 2024, at least 50% of the program must generally be completed in class in Canada. Time spent studying outside Canada is deducted from the permit duration.",
  },
  {
    q: "Does my previous education outside Canada still matter?",
    a: "Yes. A foreign credential remains relevant to admission, employment and some permanent residence pathways. An educational credential assessment may be required to establish its Canadian equivalency for immigration purposes.",
  },
  {
    q: "Is a private institution a suitable choice?",
    a: "A private institution may offer a program that meets your academic or professional goals, but PGWP eligibility varies considerably. Some private institutions offer eligible programs; others do not.",
  },
  {
    q: "Do I need a language test to qualify for a PGWP?",
    a: "Generally, yes. For PGWP applications on or after November 1, 2024, bachelor's, master's and doctoral degree graduates and graduates of other university programs must demonstrate level 7 in all four language skills. Most other college or non-university graduates must demonstrate level 5. These are the Canadian Language Benchmarks (English) or Niveaux de compétence linguistique canadiens (French). Eligible flight school graduates are exempt.",
  },
  {
    q: "Can my spouse and children accompany me?",
    a: "Your spouse or common-law partner may qualify for an open work permit if you hold a valid study permit and are enrolled in an eligible master's program of at least 16 months, doctoral program or other listed professional or qualifying program.",
  },
  {
    q: "What should I check before applying for a study permit?",
    a: "Confirm admission and whether a provincial or territorial attestation letter (PAL/TAL) is required. Also review IRCC's proof of financial support requirements, including tuition, living and travel expenses. Students must satisfy the temporary residence conditions even if they intend to apply for permanent residence later.",
  },
];

export default function PrTargetedStudyProgramPage() {
  return (
    <>
      <JsonLd data={articleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, datePublished: "2026-12-29", dateModified: "2026-12-29" })} />
      <PhotoHero
        src="/images/pages/study-guides-d77b7f5b.webp"
        alt="Three international students with backpacks and Canadian flags on a tree-lined campus path"
        title={TITLE}
        crumbs={[{ name: "PR Targeted Study Program", href: PATH }]}
        cta={{ label: "Choose the right program", href: "#choosing" }}
        imageClassName="object-[center_30%]"
      />

      {/* Intro */}
      <section className="py-10 sm:py-20">
        <Container className="max-w-5xl">
          <div className="prose-guide">
            <p className="text-lg leading-relaxed sm:text-xl">
              Choosing the right field of study is one of the most important decisions international students make when
              planning their education and future in Canada. Students should consider the program&apos;s length, career
              opportunities, occupational requirements and the labour market needs of the province where they intend to
              study and work in Canada. A program aligned with Canada&apos;s workforce needs can help graduates develop
              in-demand skills, secure relevant employment and establish a stronger foundation for future permanent
              residence pathways.
            </p>
            <p>
              Permanent residence (PR) is an immigration status that allows individuals who are not Canadian citizens to
              live and work in Canada permanently. Your choice of field of study can influence whether you qualify for a
              post-graduation work permit (PGWP), which occupations you can enter after graduation and whether your future
              work experience meets the requirements of federal or provincial immigration programs.
            </p>
          </div>
          <Note>
            <strong>Studying in Canada does not guarantee permanent residence.</strong> Students must comply with their
            study permit conditions and satisfy the requirements of any immigration pathway they intend to pursue.
          </Note>
        </Container>
      </section>

      {/* Six steps */}
      <section aria-labelledby="choosing" id="choosing-section" className="scroll-mt-24 bg-mist py-12 sm:py-20">
        <Container className="max-w-6xl">
          <SectionHeading id="choosing" title="Choosing the Right Study Program" underline />
          <ol className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-line bg-white p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-600 font-bold text-white">{i + 1}</span>
                  <s.icon aria-hidden="true" className="size-7 text-primary-600" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/80">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Eligible institution */}
      <Section id="institution" title="Choosing an Eligible Institution and Program">
        <p>
          A designated learning institution (DLI) is a school authorized by a provincial or territorial government to
          enrol international students. Students generally need a letter of acceptance from a DLI to apply for a study
          permit. A post-graduation work permit (PGWP) is an open work permit that allows eligible graduates to gain
          Canadian work experience. Not all programs at a DLI qualify for a PGWP. Confirm both the institution and the
          exact program before paying tuition or accepting an offer.
        </p>
        <DataTable
          label="PGWP eligibility by institution type"
          mobile="fit"
          headers={["Institution type", "PGWP eligibility"]}
          rows={[
            ["Public university", "Eligible programs only; verify the exact program."],
            ["Public college / institute of technology", "Eligible programs only; field-of-study rules may apply."],
            ["Private career college / private vocational school", "Often not eligible; verify institution and program."],
            ["Public-private partnership colleges", "Programs delivered through public-private curriculum licensing arrangements beginning on or after May 15, 2024, are generally ineligible."],
          ].map(([a, b], i) => ({ color: COLORS[i], cells: [a, b], bold: [false, false], numeric: [false, false] }))}
        />
        <Note>
          <strong>Note:</strong> Check the official DLI list and PGWP eligibility requirements before accepting an offer.
          Institutional designation alone does not guarantee work permit eligibility.
        </Note>
      </Section>

      {/* Program length */}
      <Section id="length" title="Program Length and PGWP Eligibility" grey>
        <p>
          The Post-Graduation Work Permit (PGWP) allows students who have graduated from eligible designated learning
          institutions (DLIs) to gain valuable Canadian work experience. This work experience may help support a future
          application for permanent residence in Canada.
        </p>
        <p>
          A PGWP may be issued for up to three years, depending on the level and duration of the completed study program.
          Choosing an eligible program of sufficient duration is therefore important for international students who intend
          to work in Canada after graduation and pursue permanent residence. The following are general PGWP duration
          guidelines.
        </p>
        <div className="not-prose mt-8 grid gap-4 sm:grid-cols-2">
          {pgwpLengths.map(([title, len, body], i) => (
            <div
              key={title}
              className={`rounded-2xl border border-line bg-white p-5 sm:p-6 ${i === pgwpLengths.length - 1 ? "sm:col-span-2" : ""}`}
              style={{ borderLeft: `5px solid ${COLORS[i]}` }}
            >
              <h3 className="!mt-0 text-lg font-bold text-ink">{title}</h3>
              {len && (
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate">
                  <CalendarRange aria-hidden="true" className="size-4" />
                  {len}
                </p>
              )}
              <p className="mt-2 leading-relaxed text-ink/80">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8">
          An eligible one-year certificate may leave less time to obtain qualifying work experience than a two-year
          program. Students completing two qualifying programs, each at least eight months long (or 900 hours for
          applicable Quebec programs), may be eligible for a combined duration. A PGWP is generally issued only once.
        </p>
        <DataTable
          label="Program examples with annual tuition, PGWP length and post-graduation salary"
          mobile="stack"
          headers={["Program", "Annual tuition (CAD)", "PGWP length", "Post-graduation salary (CAD)"]}
          rows={[
            ["2-year public college diploma (in-demand field)", "$22,000", "Up to 3 years", "$75,000"],
            ["1-year public college graduate certificate", "$22,000", "Up to 1 year", "$70,000"],
            ["2-year public master's (general)", "$45,000", "Up to 3 years", "$110,000"],
            ["4-year bachelor's (public university)", "$60,000", "Up to 3 years", "$90,000"],
            ["Practical nursing (2-year public)", "$25,000", "Up to 3 years", "$80,000"],
          ].map((r, i) => ({ color: COLORS[i], cells: r, bold: [false, false, false, false], numeric: [false, true, false, true] }))}
        />
        <Note>
          <strong>Note:</strong> Illustrative figures retained from the original chart; they are not verified current
          tuition rates or typical salaries. Actual pay varies by occupation, region, experience and licensing. Check fees
          with the institution and compare actual wages using Government of Canada Job Bank.
        </Note>
      </Section>

      {/* In-demand fields */}
      <Section id="fields" title="In-Demand Fields of Study">
        <p>
          Choosing a field of study requires more than following popular trends. International students should consider
          both their academic interests and Canada&apos;s long-term labour market needs, including opportunities in the
          province where they intend to establish their careers.
        </p>
        <p>
          The most recent published Statistics Canada enrolment release shows that in 2025, business and administration
          remained a popular field of study among international students in Canada. While enrolment figures reflect
          student preferences, prospective international students should also consider labour market demand, employment
          prospects, PGWP eligibility and potential pathways to permanent residence when selecting a study program.
        </p>
        <DataTable
          label="International student enrolments by field of study"
          mobile="fit"
          headers={["Field of Study", "Enrolments"]}
          rows={[
            ["Business and administration", 170000],
            ["Engineering and engineering technology", 62000],
            ["Arts and humanities", 43000],
            ["Health care", 34000],
          ].map(([a, n], i) => ({ color: COLORS[i], cells: [a, (n as number).toLocaleString("en-US")], bold: [false, false], numeric: [false, true] }))}
        />
        <p>
          Business and technology programs appeal to students seeking transferable qualifications across industries, while
          health care, education and the skilled trades attract students interested in more specialized careers. Career
          prospects, licensing requirements and the availability of practical training vary by program. Popularity,
          however, is not evidence that a program qualifies for a PGWP or guarantees a pathway to permanent residence.
        </p>
        <p>
          For students who apply for a study permit on or after November 1, 2024, most non-degree programs must meet
          IRCC&apos;s field-of-study requirement for PGWP eligibility. Graduates of bachelor&apos;s, master&apos;s and
          doctoral degrees are exempt from this particular requirement, but must meet all other applicable requirements.
          IRCC links eligible fields to occupations facing long-term shortages. The eligible list is frozen for 2026;
          students should check the current list when submitting their study permit or PGWP application.
        </p>

        <DataTable
          title="Study Programs Connected to Priority Occupations and Labour Market Needs"
          mobile="stack"
          headers={["Field / program examples", "Potential careers", "Future PR consideration"]}
          rows={[
            ["Nursing: registered, practical and psychiatric nursing", "Registered or practical nursing; psychiatric nursing", "Health care and social services"],
            ["Medical laboratory, diagnostic and therapeutic sciences", "Laboratory technologist or assistant, medical radiation technologist, respiratory therapist, cardiovascular technologist", "Health care and social services"],
            ["Allied health: dental hygiene, nutrition, dietetics, optometry and paramedicine", "Dental hygienist, dietitian, optometrist, paramedic", "Health care and social services"],
            ["Medicine and veterinary medicine", "Physician, specialist, veterinarian", "Health care and social services; physicians with Canadian experience may qualify under a separate category"],
            ["Early childhood education and special education", "Early childhood educator, eligible teaching roles", "Education"],
            ["Social work, psychology, community counselling and community services", "Social worker, psychologist, community service worker", "Health care and social services"],
            ["Carpentry, electrical, plumbing and welding", "Carpenter, electrician, plumber, welder", "Skilled trades"],
            ["Heavy equipment maintenance and refrigeration / air conditioning", "Heavy-duty equipment mechanic, heating and refrigeration mechanic", "Skilled trades"],
            ["Civil, mechanical and electrical engineering; cybersecurity", "Engineer, engineering technologist, cybersecurity specialist", "Selected science, technology, engineering and mathematics occupations"],
            ["Agricultural technology, food production, aviation and transport", "Employment in agriculture, food production, aviation or transport", "Selected provincial or federal pathways, depending on occupation"],
          ].map((r, i) => ({ color: COLORS[i], cells: r, bold: [false, false, false], numeric: [false, false, false] }))}
        />
        <p>
          Health care, social services, education, skilled trades and selected engineering and technology occupations are
          particularly relevant to international students because of Canada&apos;s long-term labour market needs.
        </p>
      </Section>

      {/* Labour market outlook */}
      <Section id="outlook" title="Canada's Labour Market Outlook, 2026–2035" grey>
        <p>
          According to the Canadian Occupational Projection System (COPS), developed by Employment and Social Development
          Canada (ESDC), 82 occupations are projected to face a moderate or strong risk of labour shortages between 2026
          and 2035. Most of these occupations already showed signs of shortages between 2023 and 2025, while 12 additional
          occupations are expected to experience shortages over the projection period.
        </p>
        <p>
          Canada is projected to have approximately 7.45 million job openings between 2026 and 2035, resulting from
          economic growth and workforce replacement needs, primarily retirements. Approximately three-quarters of these
          projected job openings are in occupations requiring post-secondary education or in management positions.
        </p>
        <p>Labour shortages are expected to be concentrated in the following sectors:</p>
        <ul className="not-prose mt-5 grid !list-none gap-3 !pl-0 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => (
            <li key={s.label} className="!mt-0 flex items-center gap-3 rounded-xl border border-line bg-white p-4 font-semibold text-ink">
              <s.icon aria-hidden="true" className="size-6 shrink-0 text-primary-600" strokeWidth={1.75} />
              {s.label}
            </li>
          ))}
        </ul>
        <p className="mt-8">
          For international students, these projections provide valuable guidance when choosing a field of study.
          Selecting a program that aligns with Canada&apos;s long-term workforce needs may improve employment prospects
          after graduation and support future permanent residence opportunities. However, students should also consider
          regional labour market demand, as employment prospects vary across provinces and communities.
        </p>
        <p>
          Students should consider not only current employment opportunities but also the anticipated demand for their
          chosen profession at the time of graduation. Selecting a PGWP-eligible program that aligns with future workforce
          needs and immigration priorities can improve employment prospects and help students gain qualifying Canadian work
          experience for potential permanent residence pathways. However, immigration requirements and labour market
          conditions may change during their studies.
        </p>
      </Section>

      {/* CanEdu */}
      <section aria-labelledby="plan" className="py-12 sm:py-20">
        <Container className="max-w-5xl">
          <div className="-mx-1 rounded-2xl bg-primary-700 p-6 text-white sm:mx-0 sm:rounded-3xl sm:p-12">
            <BriefcaseBusiness aria-hidden="true" className="size-10 text-white/80" strokeWidth={1.5} />
            <h2 id="plan" className="mt-4 text-2xl font-bold sm:text-4xl">
              Plan Your Studies with CanEdu Pathway
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-white/90 sm:text-lg [&_a]:font-semibold [&_a]:text-white [&_a]:underline">
              <p>
                Choosing the right field of study is an important step towards building a successful career and pursuing
                permanent residence in Canada. Your choice of program should reflect not only your academic interests and
                professional ambitions but also Canada&apos;s long-term labour shortages, provincial workforce needs and
                post-graduation work permit (PGWP) eligibility requirements.
              </p>
              <p>
                At CanEdu, we help international students identify study programs that align with their educational
                background, career objectives and long-term immigration goals. With professional legal guidance from our
                legal advisor, Dr. Muhammad Abrar, a Canadian immigration lawyer and founder of{" "}
                <a href="https://amcaim.ca/" target="_blank" rel="noopener noreferrer">
                  A&amp;M Canadian Immigration Law Corporation<span className="sr-only"> (opens in a new tab)</span>
                </a>
                , students can make informed decisions about their educational and immigration options. Our services
                include assessing your proposed study program, identifying potential permanent residence opportunities and
                preparing a comprehensive Statement of Purpose (SOP) and supporting documentation for your study permit
                application.
              </p>
              <p>
                Our experience includes successful study permit applications involving previous refusals, career changes,
                professional studies, academic interruptions, extensions and restoration. Read{" "}
                <a href="https://amcaim.ca/successful-study-permit-cases/" target="_blank" rel="noopener noreferrer">
                  Our Successful Study Permit Cases<span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                for selected examples of our work.
              </p>
              <p>
                Contact CanEdu for professional guidance on choosing a suitable study program, preparing your study permit
                application and developing an educational plan that supports your future permanent residence goals in
                Canada.
              </p>
            </div>
            <Button href="/contact" variant="white" size="lg" className="mt-8 w-full sm:w-auto">
              Speak to an Advisor
            </Button>
          </div>
        </Container>
      </section>

      <div className="border-t border-line bg-mist">
        <Faq faqs={faqs} title="Frequently Asked Questions" id="pr-faq" />
      </div>

      <LeadFormSection />
    </>
  );
}
