import { Check, Cpu, Factory, HardHat, HeartPulse, Landmark, Sprout, TriangleAlert, X } from "lucide-react";
import { PhotoHero } from "@/components/ui/PhotoHero";
import { Container } from "@/components/ui/Container";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { DataTable } from "@/components/charts/DataTables";
import { BlackPanel, BODY, Ext, GuideFaq, H2, H3, Note, PlanPanel, ReadMore, SECTION, SplitHead, Steps } from "@/components/guide/kit";
import { GuideContentsButton } from "@/components/ui/GuideContentsButton";
import { PhoneShowMore } from "@/components/ui/PhoneShowMore";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/pr-targeted-study-program";
const TITLE = "PR-Targeted Study Programs in Canada";
const DESCRIPTION =
  "How to choose a Canadian study program with your future in mind: PGWP eligibility, program length, in-demand fields, provincial priorities and pathways to permanent residence.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: "article" });

const COLORS = ["#B8387F", "#8DB63C", "#3B7DDD", "#F5A02E", "#1AA08C", "#1A9DB8", "#F28C3C", "#E6B800", "#6C84CC", "#9B59B6"];

const steps = [
  {
    title: "Identify Your Career Goals",
    body: "Determine which occupations your intended study program can prepare you for. Consider the educational qualifications, skills, work experience and professional requirements associated with your chosen career.",
  },
  {
    title: "Understand Canada's Labour Market",
    body: "Compare employment prospects, wages and job opportunities across provinces. Consider occupations expected to experience long-term labour shortages, particularly in health care, education, social services and skilled trades.",
  },
  {
    title: "Choose a PGWP-Eligible Program",
    body: "Ensure that your chosen institution and study program meet the applicable post-graduation work permit (PGWP) requirements. According to IRCC, eligible fields of study are linked to certain jobs in long-term shortage in Canada. Graduates of bachelor's, master's and doctoral degree programs are exempt from the field-of-study requirement but must meet other applicable eligibility requirements.",
  },
  {
    title: "Align Your Education with Provincial Immigration Priorities",
    body: "Select a province where your education, skills and future work experience can contribute to the local economy. Each province has different workforce needs, immigration priorities, eligibility requirements and annual nomination allocations.",
  },
  {
    title: "Understand Professional Licensing Requirements",
    body: "Certain professions require a licence, certification or registration with a provincial regulatory authority before graduates can practise. This is particularly important in medicine, nursing, engineering, psychology, teaching and certain skilled trades. Consider any additional examinations, supervised training, costs and time required to enter your profession.",
  },
  {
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

/** What each institution type means for a PGWP: yes for some programs, take care, or generally no */
const institutions = [
  { icon: Check, tone: "bg-primary-600 text-white", type: "Public university", text: "Eligible programs only; verify the exact program." },
  { icon: Check, tone: "bg-primary-600 text-white", type: "Public college / institute of technology", text: "Eligible programs only; field-of-study rules may apply." },
  { icon: TriangleAlert, tone: "bg-primary-50 text-primary-700", type: "Private career college / private vocational school", text: "Often not eligible; verify institution and program." },
  {
    icon: X,
    tone: "bg-black text-white",
    type: "Public-private partnership colleges",
    text: "Programs delivered through public-private curriculum licensing arrangements beginning on or after May 15, 2024, are generally ineligible.",
  },
];

const enrolments: [string, number][] = [
  ["Business and administration", 170000],
  ["Engineering and engineering technology", 62000],
  ["Arts and humanities", 43000],
  ["Health care", 34000],
];

/** Up to three years of PGWP drawn as three blocks; dashed when the length must be confirmed. */
function PgwpBlocks({ known }: { known: boolean }) {
  return (
    <div aria-hidden="true" className="grid w-full max-w-60 grid-cols-3 gap-1">
      {[1, 2, 3].map((y) => (
        <span
          key={y}
          className={`flex h-9 items-center justify-center font-display text-lg font-bold first:rounded-l-xl last:rounded-r-xl sm:h-16 sm:text-2xl ${
            known ? "bg-primary-600 text-white" : "border-2 border-dashed border-white/40 text-white/60"
          }`}
        >
          {known ? y : "?"}
        </span>
      ))}
    </div>
  );
}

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

      {/* Introduction */}
      <section id="introduction" aria-label="Introduction" className={SECTION}>
        <Container>
          <p className="max-w-6xl font-display text-[1.9rem] leading-[1.1] font-bold tracking-[-0.015em] text-balance text-black sm:text-6xl sm:leading-[1.04]">
            Choosing the right field of study is one of the most important decisions international students make when planning their education and future in Canada.
          </p>
          <div className="mt-6 grid gap-5 sm:mt-12 lg:grid-cols-2 lg:gap-16">
            <p className="text-[1.0625rem] leading-relaxed text-pretty text-ink sm:text-xl sm:leading-relaxed">
              Students should consider the program&apos;s length, career opportunities, occupational requirements and the labour market needs of the province where they intend to study and work in Canada. A program aligned with Canada&apos;s workforce needs can help graduates develop in-demand skills, secure relevant employment and establish a stronger foundation for future permanent residence pathways.
            </p>
            <ReadMore id="more-pr" label="What permanent residence means">
            <p className={BODY}>
              Permanent residence (PR) is an immigration status that allows individuals who are not Canadian citizens to
              live and work in Canada permanently. Your choice of field of study can influence whether you qualify for a
              post-graduation work permit (PGWP), which occupations you can enter after graduation and whether your future
              work experience meets the requirements of federal or provincial immigration programs.
            </p>
            </ReadMore>
          </div>
          <p className="mt-8 border-t-2 border-primary-600 pt-5 leading-relaxed text-ink sm:mt-14 sm:pt-8 sm:text-xl sm:leading-relaxed lg:grid lg:grid-cols-2 lg:gap-16">
            <strong className="block font-display text-[1.5rem] leading-tight font-bold text-balance text-primary-700 max-lg:mb-2 sm:text-4xl">
              Studying in Canada does not guarantee permanent residence.
            </strong>{" "}
            <span>
              Students must comply with their study permit conditions and satisfy the requirements of any immigration pathway they intend to
              pursue.
            </span>
          </p>
        </Container>
      </section>

      {/* Six steps */}
      <section aria-labelledby="choosing" className={`bg-mist ${SECTION}`}>
        <Container>
          <h2 id="choosing" className={`${H2} text-black`}>
            Choosing the Right Study Program
          </h2>
          <Steps id="step" steps={steps} />
        </Container>
      </section>

      {/* Eligible institution */}
      <section aria-labelledby="institution" className={SECTION}>
        <Container>
          <SplitHead id="institution" title="Choosing an Eligible Institution and Program">
            <p>
              A designated learning institution (DLI) is a school authorized by a provincial or territorial government to
              enrol international students. Students generally need a letter of acceptance from a DLI to apply for a study
              permit. A post-graduation work permit (PGWP) is an open work permit that allows eligible graduates to gain
              Canadian work experience. Not all programs at a DLI qualify for a PGWP. Confirm both the institution and the
              exact program before paying tuition or accepting an offer.
            </p>
          </SplitHead>
          <dl className="mt-6 border-t-2 border-black sm:mt-12">
            {institutions.map((t) => (
              <div key={t.type} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 border-b border-line py-4 sm:gap-x-6 sm:py-6 lg:grid-cols-[auto_1fr_1fr]">
                <span aria-hidden="true" className={`flex size-10 items-center justify-center rounded-full max-lg:row-span-2 max-lg:self-start sm:size-14 ${t.tone}`}>
                  <t.icon className="size-5 sm:size-7" strokeWidth={2.25} />
                </span>
                <dt className="font-display text-xl leading-tight font-bold text-black sm:text-[1.75rem]">{t.type}</dt>
                <dd className={BODY}>{t.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 sm:mt-10">
            <Note>
              <strong>Note:</strong> Check the official DLI list and PGWP eligibility requirements before accepting an offer.
              Institutional designation alone does not guarantee work permit eligibility.
            </Note>
          </div>
        </Container>
      </section>

      {/* Program length */}
      <BlackPanel labelledBy="length">
        <SplitHead id="length" title="Program Length and PGWP Eligibility" dark>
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
        </SplitHead>
        <dl className="mt-6 border-t-2 border-primary-600 sm:mt-14">
          {pgwpLengths.map(([title, len, body], i) => (
            <div key={title} className="grid gap-3 border-b border-white/20 py-5 sm:py-7 lg:grid-cols-[1fr_15rem_1.35fr] lg:items-center lg:gap-10">
              <dt>
                <span className="block font-display text-[1.4rem] leading-tight font-bold sm:text-[2rem]">{title}</span>
                {len && <span className="mt-1 block text-white/80">{len}</span>}
              </dt>
              <dd className="contents">
                <PgwpBlocks known={i < 4} />
                <span className="leading-relaxed text-white/80">{body}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[80ch] leading-relaxed text-white sm:mt-10 sm:text-lg">
          An eligible one-year certificate may leave less time to obtain qualifying work experience than a two-year
          program. Students completing two qualifying programs, each at least eight months long (or 900 hours for
          applicable Quebec programs), may be eligible for a combined duration. A PGWP is generally issued only once.
        </p>
      </BlackPanel>

      {/* Cost and pay examples */}
      <section aria-label="Program examples" className="pt-2 pb-10 sm:pb-20 lg:pb-28">
        <Container>
        <PhoneShowMore className="max-sm:mb-8 max-sm:[&_figure]:mb-0" rows={3} label="Show all 5 programs">
          <DataTable
          label="Program examples with annual tuition, PGWP length and post-graduation salary"
          mobile="stack-grid"
          mobileLabels={["Program", "Annual tuition", "PGWP length", "Post-graduation salary (CAD)"]}
          headers={["Program", "Annual tuition (CAD)", "PGWP length", "Post-graduation salary (CAD)"]}
          rows={[
            ["2-year public college diploma (in-demand field)", "$22,000", "Up to 3 years", "$75,000"],
            ["1-year public college graduate certificate", "$22,000", "Up to 1 year", "$70,000"],
            ["2-year public master's (general)", "$45,000", "Up to 3 years", "$110,000"],
            ["4-year bachelor's (public university)", "$60,000", "Up to 3 years", "$90,000"],
            ["Practical nursing (2-year public)", "$25,000", "Up to 3 years", "$80,000"],
          ].map((r, i) => ({ color: COLORS[i], cells: r, bold: [false, false, false, false], numeric: [false, true, false, true] }))}
        />
        </PhoneShowMore>
        <Note>
              <strong>Note:</strong> Illustrative figures retained from the original chart; they are not verified current
              tuition rates or typical salaries. Actual pay varies by occupation, region, experience and licensing. Check fees
              with the institution and compare actual wages using Government of Canada Job Bank.
        </Note>
        </Container>
      </section>

      {/* In-demand fields */}
      <section aria-labelledby="fields" className={`bg-mist ${SECTION}`}>
        <Container>
          <SplitHead id="fields" title="In-Demand Fields of Study">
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
          </SplitHead>
          <figure className="mt-7 sm:mt-14">
            <figcaption className="sr-only">International student enrolments by field of study</figcaption>
            <dl className="space-y-5 sm:space-y-7">
              {enrolments.map(([field, n], i) => (
                <div key={field}>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-display text-lg leading-tight font-bold text-black sm:text-[1.75rem]">{field}</dt>
                    <dd className="font-display text-lg font-bold text-black tabular-nums sm:text-[1.75rem]">{n.toLocaleString("en-US")}</dd>
                  </div>
                  <div aria-hidden="true" className="mt-2 h-4 overflow-hidden rounded-full bg-cloud sm:mt-3 sm:h-8">
                    <div className={`h-full rounded-full ${i === 0 ? "bg-primary-600" : "bg-black"}`} style={{ width: `${(n / enrolments[0][1]) * 100}%` }} />
                  </div>
                </div>
              ))}
            </dl>
          </figure>
          <div className="mt-8 sm:mt-14">
            <ReadMore id="more-fields" label="Popularity and PGWP rules" className="grid gap-4 lg:grid-cols-2 lg:gap-16">
            <p className={BODY}>
              Business and technology programs appeal to students seeking transferable qualifications across industries, while
              health care, education and the skilled trades attract students interested in more specialized careers. Career
              prospects, licensing requirements and the availability of practical training vary by program. Popularity,
              however, is not evidence that a program qualifies for a PGWP or guarantees a pathway to permanent residence.
            </p>
            <p className={BODY}>
              For students who apply for a study permit on or after November 1, 2024, most non-degree programs must meet
              IRCC&apos;s field-of-study requirement for PGWP eligibility. Graduates of bachelor&apos;s, master&apos;s and
              doctoral degrees are exempt from this particular requirement, but must meet all other applicable requirements.
              IRCC links eligible fields to occupations facing long-term shortages. The eligible list is frozen for 2026;
              students should check the current list when submitting their study permit or PGWP application.
            </p>
          </ReadMore>
          </div>
        <PhoneShowMore className="max-sm:mb-8 max-sm:[&_figure]:mb-0" rows={3} label="Show all 10 fields">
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
        </PhoneShowMore>
          <p className="max-w-[80ch] leading-relaxed font-medium text-black sm:text-lg">
            Health care, social services, education, skilled trades and selected engineering and technology occupations are
            particularly relevant to international students because of Canada&apos;s long-term labour market needs.
          </p>
        </Container>
      </section>

      {/* Labour market outlook */}
      <section aria-labelledby="outlook" className={SECTION}>
        <Container>
          <SplitHead id="outlook" title="Canada's Labour Market Outlook, 2026–2035">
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
          </SplitHead>
          <h3 className={`${H3} mt-8 max-w-3xl text-black sm:mt-16`}>Labour shortages are expected to be concentrated in the following sectors:</h3>
          <ul className="mt-4 border-t-2 border-black sm:mt-8 lg:grid lg:grid-cols-2 lg:gap-x-16">
            {sectors.map((s) => (
              <li key={s.label} className="flex items-center gap-4 border-b border-line py-3.5 font-display text-xl leading-tight font-semibold text-black sm:gap-6 sm:py-6 sm:text-[1.75rem]">
                <s.icon aria-hidden="true" className="size-8 shrink-0 text-primary-600 sm:size-12" strokeWidth={1.5} />
                {s.label}
              </li>
            ))}
          </ul>
          <div className="mt-7 sm:mt-12">
            <ReadMore id="more-outlook" label="What this means for your choice" className="grid gap-4 lg:grid-cols-2 lg:gap-16">
            <p className={BODY}>
              For international students, these projections provide valuable guidance when choosing a field of study.
              Selecting a program that aligns with Canada&apos;s long-term workforce needs may improve employment prospects
              after graduation and support future permanent residence opportunities. However, students should also consider
              regional labour market demand, as employment prospects vary across provinces and communities.
            </p>
            <p className={BODY}>
              Students should consider not only current employment opportunities but also the anticipated demand for their
              chosen profession at the time of graduation. Selecting a PGWP-eligible program that aligns with future workforce
              needs and immigration priorities can improve employment prospects and help students gain qualifying Canadian work
              experience for potential permanent residence pathways. However, immigration requirements and labour market
              conditions may change during their studies.
            </p>
          </ReadMore>
          </div>
        </Container>
      </section>

      <PlanPanel
        title="Plan Your Studies with CanEdu Pathway"
        lead={<>Choosing the right field of study is an important step towards building a successful career and pursuing
            permanent residence in Canada. Your choice of program should reflect not only your academic interests and
            professional ambitions but also Canada&apos;s long-term labour shortages, provincial workforce needs and
            post-graduation work permit (PGWP) eligibility requirements.</>}
      >
        <p>
              At CanEdu, we help international students identify study programs that align with their educational
              background, career objectives and long-term immigration goals. With professional legal guidance from our
              legal advisor, Dr. Muhammad Abrar, a Canadian immigration lawyer and founder of{" "}
              <Ext href="https://amcaim.ca/">A&amp;M Canadian Immigration Law Corporation</Ext>
              , students can make informed decisions about their educational and immigration options. Our services
              include assessing your proposed study program, identifying potential permanent residence opportunities and
              preparing a comprehensive Statement of Purpose (SOP) and supporting documentation for your study permit
              application.
            </p>
        <p>
              Our experience includes successful study permit applications involving previous refusals, career changes,
              professional studies, academic interruptions, extensions and restoration. Read{" "}
              <Ext href="https://amcaim.ca/successful-study-permit-cases/">Our Successful Study Permit Cases</Ext>{" "}
              for selected examples of our work.
            </p>
        <p>
              Contact CanEdu for professional guidance on choosing a suitable study program, preparing your study permit
              application and developing an educational plan that supports your future permanent residence goals in
              Canada.
            </p>
      </PlanPanel>

      <GuideFaq faqs={faqs} id="pr-faq" />

      <GuideContentsButton
        watchId="introduction"
        items={[
          ["introduction", "Introduction"],
          ["choosing", "Choosing the Right Study Program"],
          ["institution", "Choosing an Eligible Institution"],
          ["length", "Program Length and PGWP Eligibility"],
          ["fields", "In-Demand Fields of Study"],
          ["outlook", "Labour Market Outlook"],
          ["plan", "Plan Your Studies with CanEdu Pathway"],
          ["pr-faq-title", "Frequently Asked Questions"],
        ]}
      />
      <LeadFormSection card />
    </>
  );
}
