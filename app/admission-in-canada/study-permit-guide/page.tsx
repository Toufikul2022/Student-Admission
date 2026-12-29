import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { BookOpenCheck, CheckCircle2, ChevronDown, FileCheck2, Info, Lightbulb, ListOrdered, Scale, Wallet } from "lucide-react";
import { PhotoHero } from "@/components/ui/PhotoHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { DataTable } from "@/components/charts/DataTables";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { GuideContentsButton } from "@/components/ui/GuideContentsButton";

const PATH = "/admission-in-canada/study-permit-guide";
const TITLE = "Canadian Study Permit Application Guide";
const DESCRIPTION =
  "From admission to arrival in Canada: study permit requirements, PAL/TAL and CAQ, proof of funds, Statements of Purpose, PGWP, maintaining status, refusals and lessons from Federal Court decisions.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: "article" });

const IRCC = "https://www.canada.ca/en/immigration-refugees-citizenship/services";
const AM = "https://amcaim.ca";
const COLORS = ["#B8387F", "#8DB63C", "#3B7DDD", "#F5A02E", "#1AA08C", "#1A9DB8", "#F28C3C", "#E6B800", "#6C84CC", "#9B59B6"];

/* ---------- small building blocks ---------- */

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function GuideSection({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24 border-t border-line pt-8 first:border-t-0 first:pt-0 sm:scroll-mt-28 sm:pt-12">
      <h2 id={id} className="flex scroll-mt-24 sm:scroll-mt-28 items-start gap-3 text-2xl leading-tight font-bold text-ink sm:text-3xl">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-base text-white sm:mt-1 sm:size-9">
          {n}
        </span>
        <span>{title}</span>
      </h2>
      <div className="prose-guide mt-5">{children}</div>
    </section>
  );
}

function Sub({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={id} className="scroll-mt-24 !text-xl sm:scroll-mt-28">
      {children}
    </h3>
  );
}

function Callout({ icon: Icon = Info, title, children, tone = "white" }: { icon?: LucideIcon; title?: string; children: ReactNode; tone?: "white" | "red" }) {
  return (
    <div
      className={
        tone === "red"
          ? "not-prose mt-6 rounded-2xl border border-primary-600/20 bg-primary-50 p-5 text-ink sm:p-6"
          : "not-prose mt-6 rounded-2xl border border-line border-l-4 border-l-primary-600 bg-white p-5 text-ink shadow-card sm:p-6"
      }
    >
      {title && (
        <p className="flex items-start gap-2.5 font-bold text-ink">
          <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
          {title}
        </p>
      )}
      <div className={`space-y-3 text-[0.95rem] leading-relaxed sm:text-base [&_a]:font-semibold [&_a]:text-primary-700 [&_a]:underline ${title ? "mt-3" : ""}`}>
        {children}
      </div>
    </div>
  );
}

function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="!list-none space-y-2.5 !pl-0">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2.5">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function LabelledList({ items }: { items: [string, ReactNode][] }) {
  return (
    <ul className="not-prose mt-5 grid !list-none gap-3 !pl-0 sm:grid-cols-2">
      {items.map(([label, text], i) => (
        <li key={label} className="!mt-0 rounded-xl border border-line border-l-4 bg-white p-4 text-[0.95rem] leading-relaxed text-ink sm:text-base" style={{ borderLeftColor: COLORS[i % COLORS.length] }}>
          <strong className="block text-ink">{label}</strong>
          <span className="text-ink/80">{text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Build DataTable rows from plain cell arrays. */
function rowsOf(rows: ReactNode[][], numeric: boolean[] = []) {
  return rows.map((cells, i) => ({
    color: COLORS[i % COLORS.length],
    cells,
    bold: cells.map(() => false),
    numeric: cells.map((_, j) => !!numeric[j]),
  }));
}

/* ---------- content ---------- */

const toc: [string, string][] = [
  ["sp-1", "What is a study permit?"],
  ["sp-2", "Choosing your study program"],
  ["sp-3", "Where to apply"],
  ["sp-4", "Study permit requirements"],
  ["sp-5", "Financial requirements"],
  ["sp-6", "Your Statement of Purpose (SOP)"],
  ["sp-7", "Temporary intent and home-country ties"],
  ["sp-8", "Post-graduation work permit (PGWP)"],
  ["sp-9", "Maintaining your student status"],
  ["sp-10", "Common reasons for refusal"],
  ["sp-11", "What to do about a refusal"],
  ["sp-12", "Lessons from Federal Court decisions"],
  ["sp-13", "Frequently asked questions"],
  ["sp-14", "Our successful study permit cases"],
  ["sp-15", "Plan your studies with CanEdu Pathway"],
];

const journey = [
  "Choose a designated learning institution and confirm the program’s post-graduation work permit eligibility.",
  "Apply for admission and obtain your Letter of Acceptance (LOA).",
  "Obtain a Provincial or Territorial Attestation Letter (PAL/TAL) or Quebec Acceptance Certificate (CAQ), if required.",
  "Prepare your financial evidence, Statement of Purpose and other required documents.",
  "Submit the correct study permit application, pay the applicable fees and complete any biometrics or medical examination requirements.",
  "Monitor your application, prepare for your arrival and comply with the conditions of your permit throughout your studies.",
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Can I apply after a previous study permit refusal?",
    a: "Often, yes, if you remain eligible. The refusal and current circumstances should be reviewed first. The useful question is what the new application can establish that the previous one did not, or whether the earlier decision should instead be challenged.",
  },
  {
    q: "Can a diploma after a bachelor’s or master’s degree make sense?",
    a: "Yes. Practical training, specialization or a credible career transition may provide a clear reason. The application should explain the actual learning and its relevance. The credential’s label alone does not determine the outcome.",
  },
  {
    q: "Do I need property or a guaranteed job to prove ties?",
    a: "There is no universal property-ownership or guaranteed-job requirement. The relevant question is what the complete evidence shows about your circumstances and compliance with a temporary stay. Claims about employment or assets must be accurate.",
  },
  {
    q: "Does an admission offer guarantee a study permit or a PGWP?",
    a: "No. Admission, study permit eligibility and PGWP eligibility involve different requirements. Each should be assessed separately before the student commits to the proposed pathway.",
  },
  {
    q: "Can my spouse or children accompany me?",
    a: "They may be able to apply for the appropriate status, but their eligibility is assessed separately. A student’s admission or permit does not automatically authorize a spouse to work. Family funding, schooling and temporary residence arrangements also need attention.",
  },
  {
    q: "Can I work while studying in Canada?",
    a: (
      <>
        Yes, if you meet the applicable work authorization requirements. Eligible students may generally work up to 24 hours per week off campus
        during regular academic sessions and full-time during scheduled breaks. On-campus work and practical placements have their own rules. You
        cannot assume that a valid study permit always authorizes employment, particularly during a leave from studies. See{" "}
        <Ext href={`${IRCC}/study-canada/work.html`}>IRCC’s student work rules</Ext>.
      </>
    ),
  },
  {
    q: "How long does a study permit application take?",
    a: (
      <>
        Processing times change and vary by application type and circumstances.{" "}
        <Ext href={`${IRCC}/application/check-processing-times.html`}>IRCC’s current processing-time tool</Ext> provides estimates, not a guaranteed
        decision date. Admission deadlines and deferral arrangements should be considered separately.
      </>
    ),
  },
];

const sources: [string, string][] = [
  ["IRCC: Study Permit", `${IRCC}/study-canada/study-permit.html`],
  ["IRCC: Proof of Financial Support", `${IRCC}/study-canada/study-permit/get-documents/financial-support.html`],
  ["IRCC: Provincial or Territorial Attestation Letter", `${IRCC}/study-canada/study-permit/get-documents/provincial-attestation-letter.html`],
  ["IRPR s. 215", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-215.html"],
  ["IRPR s. 220", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-220.html"],
  ["IRPR s. 222", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-222.html"],
  ["IRPA s. 22", "https://laws-lois.justice.gc.ca/eng/acts/i-2.5/section-22.html"],
  ["IRPA s. 72", "https://laws-lois.justice.gc.ca/eng/acts/i-2.5/section-72.html"],
];

function TocList({ className = "" }: { className?: string }) {
  return (
    <ol className={`space-y-0.5 text-sm ${className}`}>
      {toc.map(([id, label], i) => (
        <li key={id}>
          <a href={`#${id}`} className="flex gap-2.5 rounded-lg px-2 py-1.5 text-ink/80 transition-colors hover:bg-mist hover:text-primary-700">
            <span className="w-5 shrink-0 text-right font-semibold text-primary-700 tabular-nums">{i + 1}</span>
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function StudyPermitGuidePage() {
  return (
    <>
      <JsonLd data={articleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, datePublished: "2026-12-29", dateModified: "2026-12-29" })} />
      <PhotoHero
        src="/images/pages/contact-9cc05f61.webp"
        alt="Group of smiling international students holding Canadian flags in front of a red wall"
        title={TITLE}
        crumbs={[
          { name: "Admission in Canada", href: "/admission-in-canada" },
          { name: "Study Permit Application Guide", href: PATH },
        ]}
        cta={{ label: "Start the guide", href: "#journey" }}
      />

      {/* Intro + journey */}
      <section className="py-10 sm:py-16">
        <Container className="max-w-5xl">
          <p className="text-sm font-semibold tracking-wide text-primary-700 uppercase">
            From admission to arrival in Canada | Legal guidance from A&amp;M Canadian Immigration Law Corporation
          </p>
          <div className="prose-guide mt-5">
            <p className="text-lg leading-relaxed sm:text-xl">
              Planning to study in Canada? Receiving an admission offer is only the first step. Most international students also need a study permit
              from Immigration, Refugees and Citizenship Canada (IRCC). Before applying, you should understand the admission requirements, the cost of
              your studies, the documents IRCC requires and how your education can support your career and future immigration plans.
            </p>
            <p>
              At CanEdu Pathway, we guide students in choosing a province, institution and study program. Our legal team at{" "}
              <Ext href={`${AM}/`}>A&amp;M Canadian Immigration Law Corporation</Ext> provides individualized immigration advice, prepares study permit
              applications and develops detailed Statements of Purpose (SOPs). We also assist students who have experienced refusals, academic
              interruptions or changes in their immigration circumstances.
            </p>
          </div>

          <div id="journey" className="mt-10 scroll-mt-28 rounded-3xl bg-mist p-5 sm:p-8">
            <h2 className="flex items-start gap-2.5 text-2xl leading-tight font-bold text-ink sm:items-center sm:text-3xl">
              <ListOrdered aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-primary-600 sm:mt-0" />
              Your study permit journey at a glance
            </h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {journey.map((step, i) => (
                <li key={i} className="flex gap-3 rounded-2xl border border-line bg-white p-4 sm:p-5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">{i + 1}</span>
                  <span className="text-[0.95rem] leading-relaxed text-ink sm:text-base">{step}</span>
                </li>
              ))}
            </ol>
            <Button href="/contact" size="lg" className="mt-6 !h-auto min-h-13 w-full py-3 text-center leading-snug !whitespace-normal sm:w-auto">
              Get professional study permit assistance
            </Button>
          </div>
        </Container>
      </section>

      {/* Guide body with contents */}
      <section aria-label="Study permit guide" className="border-t border-line py-8 sm:py-16">
        <Container className="max-w-6xl">
          <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
            {/* Contents: collapsible on phones and tablets, sticky sidebar on desktop */}
            <nav aria-label="Explore the study permit guide" className="mb-10 lg:mb-0">
              <details id="guide-toc" className="group scroll-mt-24 rounded-2xl border border-line bg-white p-4 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-2.5 font-bold text-ink [&::-webkit-details-marker]:hidden">
                  <BookOpenCheck aria-hidden="true" className="size-5 text-primary-600" />
                  Explore the study permit guide
                  <ChevronDown aria-hidden="true" className="ml-auto size-5 text-primary-700 transition-transform group-open:rotate-180" />
                </summary>
                <TocList className="mt-3" />
              </details>
              <div className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-line bg-white p-4 lg:block">
                <p className="flex items-center gap-2 px-2 pb-2 text-sm font-bold tracking-wide text-ink uppercase">
                  <BookOpenCheck aria-hidden="true" className="size-4 text-primary-600" />
                  On this page
                </p>
                <TocList />
              </div>
            </nav>

            <div className="min-w-0 space-y-10 sm:space-y-14">
              <GuideSection id="sp-1" n={1} title="What is a study permit?">
                <p>
                  A study permit is the document that allows most foreign nationals to study at designated learning institutions in Canada. Certain
                  individuals and short courses may be exempt from the requirement. If you intend to continue into a longer program, do not assume that a
                  short-course exemption will authorize the additional studies.
                </p>
                <Callout icon={Info} title="Study permit, visa and letter of introduction: what is the difference?">
                  <p>
                    A study permit authorizes your studies. A temporary resident visa (TRV) or electronic travel authorization (eTA) is a travel document,
                    not permission to study. If you apply from outside Canada and are approved, you normally receive a port of entry letter of
                    introduction; the actual study permit is generally issued when you arrive and satisfy the border services officer. See{" "}
                    <Ext href={`${IRCC}/study-canada/study-permit.html`}>IRCC’s study permit guidance</Ext>.
                  </p>
                </Callout>
                <p className="mt-6">
                  To qualify, you must generally be enrolled at an eligible school, have enough money to pay your tuition, living expenses and return
                  transportation, meet applicable admissibility requirements and satisfy the officer that you will leave Canada when required. The legal
                  framework includes sections 216, 219 and 220 of the Immigration and Refugee Protection Regulations (IRPR). Additional requirements depend
                  on your application and circumstances. See <Ext href={`${IRCC}/study-canada/study-permit/eligibility.html`}>study permit eligibility</Ext>.
                </p>
              </GuideSection>

              <GuideSection id="sp-2" n={2} title="Choosing your study program">
                <p>
                  The type of qualification you choose affects the skills you acquire, the length and cost of your studies, and potentially your work
                  permit eligibility. Diplomas, degrees and other credentials are educational choices, not separate legal classes of study permit. Your
                  application should explain why the qualification is suitable for your background and future career.
                </p>
                <DataTable
                  title="Educational Pathways and What to Explain"
                  mobile="stack"
                  headers={["Educational pathway", "What a well-prepared application should explain"]}
                  mobileLabels={["Educational pathway", ""]}
                  rows={rowsOf([
                    ["Primary and secondary school", "The child’s educational needs, admission, living and care arrangements, parental consent where relevant, funding and the accompanying family’s immigration arrangements."],
                    ["Certificate or diploma", "The practical skills or occupational preparation the program offers and how they fit the applicant’s background and plans."],
                    ["Postgraduate or post-baccalaureate diploma", "The specific learning added after an earlier degree, including a specialization, professional transition or practical training that the earlier qualification did not provide."],
                    ["Bachelor’s degree", "Academic preparation, the choice of discipline and institution, the proposed progression through the degree and realistic plans after graduation."],
                    ["Course-based master’s degree", "The advanced knowledge, professional development or specialization sought, with a clear connection to the applicant’s experience and objectives."],
                    ["Research or thesis-based master’s degree", "Research interests, the program’s research environment, supervision where confirmed, relevant academic preparation and the terms of any funding."],
                    ["PhD or doctoral studies", "The proposed research direction, supervisory arrangements, facilities, funding and how the doctorate fits the applicant’s academic or professional development."],
                    ["Professional or licensing-related studies", "The relationship between the program, professional requirements and the applicant’s existing credentials. Completion of a course should not be presented as guaranteed professional licensing."],
                    ["Language, prerequisite or pathway studies", "The purpose of the preliminary stage, the conditions for progressing to the next program and what the current admission offer actually confirms."],
                  ])}
                />
                <p>
                  Returning to school later in life, changing careers or taking a diploma after a degree can be reasonable. Explain the additional skills
                  you need and why the program is the right next step. If you are admitted to a preparatory or prerequisite program, distinguish that offer
                  from any future admission to a degree, which may have separate entry requirements.
                </p>
              </GuideSection>

              <GuideSection id="sp-3" n={3} title="Where to apply">
                <Sub id="sp-3-1">3.1 Applications from outside Canada</Sub>
                <p>
                  Most prospective international students apply before travelling to Canada. Your application should show what you intend to study, how the
                  program fits your education or employment history, how you will fund your studies and how you will comply with your temporary residence
                  obligations. Disclose any previous refusals and immigration history accurately.
                </p>
                <p>
                  If you live in a country other than your country of citizenship, include evidence of your lawful status there, its duration and your plans
                  after graduation. Employment, family and residential ties in that country may be relevant; the assessment is not limited to your country of
                  citizenship.
                </p>
                <Sub id="sp-3-2">3.2 Applications from inside Canada</Sub>
                <p>
                  Not everyone who is already in Canada can apply for a study permit from inside the country. Section 215 of the IRPR identifies eligible
                  categories, including certain permit holders, family members and students who have completed a required prerequisite course, subject to
                  the applicable conditions. A visitor who receives a college or university offer should confirm eligibility before attempting to change
                  status.
                </p>
                <p>
                  Already studying in Canada? You may need to extend your study permit, apply to change your institution or restore your status if you have
                  lost it. Check your current authorization, enrolment history and deadlines before taking action. You must still meet the applicable
                  financial, study purpose and temporary residence requirements.
                </p>
                <DataTable
                  title="Application Situations and Key Issues"
                  mobile="stack"
                  headers={["Application situation", "Issues that need particular attention"]}
                  mobileLabels={["Application situation", ""]}
                  rows={rowsOf([
                    ["First application from abroad", "Admission, educational purpose, funding, temporary intent, immigration history and any previous refusals."],
                    ["First application while in Canada", "Eligibility to apply inland, current status, lawful authority to begin studying and the ordinary study permit requirements."],
                    ["Extension", "Filing before status expires, academic progress, continued enrolment, financial support and compliance with permit conditions."],
                    ["Change of school or program", "Whether a new permit or other authorization is required, when the change may take effect and whether the revised studies are coherent."],
                    ["Restoration", "The date and reason status was lost, whether restoration is legally available, the filing deadline and restrictions while awaiting a decision."],
                  ])}
                />
                <p>
                  IRCC’s instructions on <Ext href={`${IRCC}/study-canada/study-permit/apply.html`}>applying for a study permit from inside Canada</Ext> should
                  be checked against the applicant’s particular route. An inland application and an application processed under an overseas route are not
                  interchangeable simply because the person is physically present in Canada.
                </p>
              </GuideSection>

              <GuideSection id="sp-4" n={4} title="Study permit requirements">
                <Sub id="sp-4-1">4.1 Admission and the designated learning institution</Sub>
                <p>
                  A Designated Learning Institution (DLI) is a school approved by a provincial or territorial government to host international students.
                  Choose the exact campus and program, confirm the intake and obtain a valid Letter of Acceptance (LOA), which is the school’s official
                  confirmation of admission. IRCC may require the school to verify the LOA; an inaccurate, expired or unverified letter can prevent
                  processing.
                </p>
                <p>
                  Admission to a university or college is not a study permit approval. Academic and language requirements set by the school are separate from
                  IRCC’s immigration requirements. The officer assesses the application and its supporting evidence independently, including any concerns
                  about academic preparation.
                </p>
                <Sub id="sp-4-2">4.2 Provincial or territorial attestation and Quebec requirements</Sub>
                <p>
                  A Provincial Attestation Letter (PAL) or Territorial Attestation Letter (TAL) confirms that there is space for you within the province or
                  territory’s study permit allocation. Most students who need one obtain it through their school. Whether you require a letter depends on your
                  level of study, institution, application type and the rules in effect when you apply. An application missing a required PAL/TAL may be
                  returned without processing.
                </p>
                <p>
                  Since January 1, 2026, applicants to a degree-granting master’s or doctoral program at a public DLI are exempt from the PAL/TAL requirement.
                  Primary and secondary students are also among the exempt categories. Check the{" "}
                  <Ext href={`${IRCC}/study-canada/study-permit/get-documents/provincial-attestation-letter.html`}>current PAL/TAL requirements</Ext> to confirm
                  that an exemption actually applies to you.
                </p>
                <p>
                  For studies in Quebec, a Quebec Acceptance Certificate (CAQ) is generally required unless an exemption applies. Quebec’s selection and
                  financial requirements need a separate assessment. A PAL/TAL exemption does not automatically remove a CAQ requirement.
                </p>
                <Sub id="sp-4-3">4.3 Identity, admissibility and a complete application</Sub>
                <Callout icon={FileCheck2} title="Study permit document checklist" tone="red">
                  <Checklist
                    items={[
                      "Valid passport or travel document and required application forms.",
                      "Letter of Acceptance (LOA) from the designated learning institution.",
                      "PAL/TAL or CAQ, when required, or evidence of an applicable exemption.",
                      "Proof of financial support, including available funds, their source and the proposed study budget.",
                      "Letter of explanation or Statement of Purpose, academic records and relevant employment or personal documents.",
                      "Biometrics, medical examination and police certificate, when required; translations and any visa office-specific documents.",
                    ]}
                  />
                </Callout>
                <p className="mt-6">
                  Passport validity may affect the permit duration. Use IRCC’s{" "}
                  <Ext href={`${IRCC}/study-canada/study-permit/get-documents.html`}>required documents checklist</Ext> for your particular circumstances.
                </p>
                <p>
                  Complete the forms accurately, especially your previous refusals, travel, education, employment and immigration history. Inconsistent or
                  incomplete information can lead to serious concerns, including misrepresentation. Criminal, medical or security concerns may require
                  individualized legal advice.
                </p>
                <Callout icon={Info} title="After submitting your application">
                  <p>
                    Monitor your IRCC account for requests for documents, biometrics or medical examinations. Processing times vary. If your admission is
                    deferred, contact your school and follow{" "}
                    <Ext href={`${IRCC}/study-canada/study-permit/after-apply-next-steps.html`}>IRCC’s instructions after applying</Ext>, including providing an
                    updated LOA where required.
                  </p>
                  <p>
                    If approved from outside Canada, check your letter of introduction, passport and travel documents; bring your LOA and supporting evidence
                    when travelling. Do not start working before your studies begin. If you wish to change your school before arriving or defer your intake,
                    check the <Ext href={`${IRCC}/study-canada/study-permit/prepare-arrival.html`}>arrival requirements</Ext> before making travel arrangements.
                  </p>
                </Callout>
              </GuideSection>

              <GuideSection id="sp-5" n={5} title="Financial requirements">
                <p>
                  You must generally show that you have sufficient and available money for your tuition fees, living expenses and transportation for yourself
                  and accompanying family members, without relying on employment in Canada. This is a legal requirement under section 220 of the IRPR. A
                  realistic budget includes more than the minimum living-expense amount.
                </p>
                <p>
                  <Ext href={`${IRCC}/study-canada/study-permit/get-documents/financial-support.html`}>IRCC’s current financial requirements</Ext> call for
                  funds for the first year and, for a longer program, a credible explanation of funding for the remaining studies. For applications submitted
                  on or after September 1, 2026, the general living-expense requirement outside Quebec is <strong>CAN$23,448 for one person</strong>,
                  excluding tuition and transportation. Accompanying family members increase the amount. These figures are updated annually; Quebec and
                  certain special programs have different rules.
                </p>
                <DataTable
                  title="Minimum Annual Living Expenses: All Provinces and Territories Except Quebec"
                  mobile="fit"
                  headers={["Number of family members (including the applicant)", "Amount required per year (excluding tuition and transportation costs) (in CAN$)"]}
                  rows={rowsOf(
                    [
                      ["1", "$23,448"],
                      ["2", "$29,192"],
                      ["3", "$35,888"],
                      ["4", "$43,572"],
                      ["5", "$49,419"],
                      ["6", "$55,736"],
                      ["7", "$62,054"],
                      ["If more than 7 people, each additional family member", "$6,318"],
                    ],
                    [false, true],
                  )}
                  note="Minimum annual living expenses (CAD), excluding tuition and transportation"
                />
                <Callout icon={Lightbulb}>
                  <p>
                    <strong>Example:</strong> If you and 2 family members want to come to a province or territory (other than Quebec) for a year, you’ll need
                    $35,888 for living expenses.
                  </p>
                </Callout>
                <Callout icon={Wallet} title="What can you use as proof of funds?" tone="red">
                  <Checklist
                    items={[
                      "Personal bank statements covering the required period and evidence of where the funds came from.",
                      "Proof of tuition or accommodation payments, education loans, Canadian bank accounts or Guaranteed Investment Certificates (GICs), where applicable.",
                      "Scholarship or funding letters confirming the amount, duration and conditions of the award.",
                      "A sponsor’s letter together with evidence of their relationship to you, available funds, income and ability to support your studies.",
                    ]}
                  />
                </Callout>
                <p className="mt-6">
                  Explain significant deposits and demonstrate that you can actually access the funds when needed. Property ownership or net worth alone is
                  not necessarily proof that tuition and living expenses can be paid. A scholarship may cover only part of your costs.
                </p>
                <p>
                  A&amp;M’s financial assessment considers the source, availability and consistency of your funding, including who will pay your tuition and
                  living costs and how you will fund the remaining years of a longer program. Supporting documents should show a clear and credible financial
                  plan.
                </p>
                <p>
                  For a detailed discussion of financial requirements and related refusal concerns, read our comprehensive article on{" "}
                  <Ext href={`${AM}/study-permit-refusal-financial-resources-source-of-funds/`}>Financial Resources, Source of Funds and Sponsorship</Ext>.
                </p>
              </GuideSection>

              <GuideSection id="sp-6" n={6} title="Your Statement of Purpose (SOP)">
                <p>
                  A Statement of Purpose (SOP), also called a study plan or letter of explanation, is where you explain why you want to study in Canada and
                  show how your proposed education relates to your circumstances. IRCC recommends a letter of explanation to explain your reasons for
                  studying in Canada and demonstrate that you understand your responsibilities as an international student. See{" "}
                  <Ext href={`${IRCC}/study-canada/study-permit/get-documents.html`}>IRCC’s document requirements</Ext>.
                </p>
                <p>
                  Your SOP should answer the questions an officer needs to understand your application. Why this program and institution? Why now? What
                  knowledge or professional skills will you gain? How will you pay for your education? What are your plans after completing it? A generic
                  template or unsupported promises will not explain your individual circumstances. Your account should be genuine, specific and consistent
                  with the supporting documents.
                </p>
                <Sub id="sp-6-1">6.1 Professional SOP preparation by a Canadian immigration lawyer</Sub>
                <p>
                  <Ext href={`${AM}/dr-muhammad-abrar/`}>Dr. Muhammad Abrar</Ext>, the founding principal of A&amp;M Canadian Immigration Law Corporation,
                  holds a PhD in Law from the University of Glasgow, United Kingdom. His background in higher education, academic research and legal
                  scholarship informs our approach to preparing comprehensive Statements of Purpose.
                </p>
                <p>
                  Dr. Abrar’s academic training and experience in Canadian immigration law allow him to assess both the educational purpose and the
                  immigration requirements of a proposed study plan. Our legal team examines program curricula, academic progression, career development,
                  finances, immigration history and relevant legal authorities. Each SOP is developed around the student’s own evidence, rather than relying
                  on a standard template or promising a particular result.
                </p>
                <Sub id="sp-6-2">6.2 What your SOP should address</Sub>
                <p>Our legal team prepares or reviews your SOP and supporting submissions, addressing the following matters as relevant to your case:</p>
                <LabelledList
                  items={[
                    ["Academic and employment history", "The applicant’s qualifications, experience, interruptions and reasons for returning to education."],
                    ["Program selection", "Relevant courses, practical training, specialization, research opportunities or professional preparation, checked against reliable program information."],
                    ["Educational progression", "How the proposed studies add to existing knowledge or support a credible change of direction."],
                    ["Choice of institution and location", "The features that matter to this applicant, including relevant alternatives where the comparison helps explain the choice."],
                    ["Career or research objectives", "Realistic plans and supporting evidence, including an employer’s confirmation where it genuinely exists."],
                    ["Financial and personal circumstances", "A coherent explanation that agrees with the documents and application forms."],
                    ["Previous concerns", "An accurate response to earlier refusals, inconsistencies or compliance issues."],
                    ["Relevant legal principles", "Court decisions and immigration rules that help explain a material issue in the particular file."],
                  ]}
                />
                <p className="mt-6">
                  Some visa offices prescribe specific study plan questions, length limits or other documents. Our legal team adapts the SOP to these
                  instructions and organizes the evidence so that the key points are clear and easy to locate.
                </p>
                <Sub id="sp-6-3">6.3 Why a complete application matters</Sub>
                <p>
                  A well-prepared application helps the officer assess the evidence and creates a record of what you submitted. If a refusal occurs despite
                  relevant information having been provided, that record may be important in considering the available legal options.
                </p>
                <p>
                  This matters because judicial review generally assesses the decision using the record before the officer, subject to limited exceptions.
                  Applicants cannot ordinarily repair an incomplete application by introducing a new explanation for the first time in court. In{" "}
                  <Ext href="https://www.canlii.org/en/ca/fct/doc/2024/2024fc1157/2024fc1157.html">Badiru v. Canada, 2024 FC 1157</Ext>, the Court declined to
                  admit explanations that could have been provided with the extension application and upheld the refusal.
                </p>
                <p>
                  Our aim is to present the relevant facts and evidence thoroughly from the outset. If a refusal occurs, that record supports a more informed
                  assessment of reconsideration, a new application or judicial review. Neither the length of a submission nor the number of cases cited
                  guarantees approval or a successful challenge.
                </p>
              </GuideSection>

              <GuideSection id="sp-7" n={7} title="Temporary intent and home-country ties">
                <p>
                  You must satisfy the immigration officer that you will leave Canada when required. Your family circumstances, employment, finances, country
                  of residence and future plans may all be relevant. The evidence should reflect your actual age, circumstances and commitments.
                </p>
                <p>
                  There is no single checklist of home-country ties that every student must satisfy. For example, a young student may not own property or
                  have established employment, while a mature applicant may have professional obligations or dependants. The following table illustrates
                  different kinds of evidence that may help explain your circumstances.
                </p>
                <DataTable
                  title="Home-Country Ties: Areas of Connection"
                  mobile="stack"
                  headers={["Area of connection", "Examples that may be relevant"]}
                  mobileLabels={["Area of connection", ""]}
                  rows={rowsOf([
                    ["Immediate family", "A spouse or partner, children, parents or siblings who remain outside Canada, with an accurate account of who is travelling."],
                    ["Care and support responsibilities", "Genuine caregiving duties, dependants and continuing financial responsibilities."],
                    ["Permanent home and residence", "A family household, owned or rented accommodation and a history of residence outside Canada."],
                    ["Employment", "An existing position, approved educational leave, continuing employment arrangements or a documented opportunity after study."],
                    ["Career development", "A credible promotion, professional advancement or a specific role connected to the proposed qualification."],
                    ["Business interests", "Active ownership, a family business, ongoing contracts, clients or responsibilities requiring the applicant’s involvement."],
                    ["Professional connections", "Licensing, professional memberships, established networks or continuing involvement in a professional field."],
                    ["Property and assets", "Land, a home, investments or income-producing assets, with their ownership and practical significance explained."],
                    ["Succession or inheritance", "Documented business succession or inheritance arrangements, distinguished from speculative future expectations."],
                    ["Education and research", "Continuing academic relationships, research collaborations or a realistic plan to use the qualification abroad."],
                    ["Community and social roots", "Sustained community involvement, cultural or religious connections and established social relationships."],
                    ["Family financial arrangements", "Genuine sponsorship or ongoing financial links that help explain the applicant’s circumstances."],
                    ["Personal establishment", "Belongings, a vehicle, pets or other personal commitments, considered as supporting context rather than decisive evidence."],
                    ["Plans after study", "Specific employment, business, research or further educational plans that are realistic and supported where possible."],
                    ["Lawful residence in another country", "Residence status, its expiry or renewal arrangements, employment, family and a credible plan to return there where applicable."],
                  ])}
                />
                <p>
                  Travel history and previous compliance can provide additional context. Limited travel does not, by itself, prove that an applicant will
                  overstay. Having relatives in Canada, travelling with a spouse or being unmarried should also be assessed as part of the full circumstances
                  rather than treated as an automatic refusal ground.
                </p>
                <p>
                  Canadian law recognizes <strong>dual intent</strong>: a person can hope to become a permanent resident and still qualify for temporary
                  residence. Under section 22(2) of the Immigration and Refugee Protection Act (IRPA), the officer must remain satisfied that the person will
                  leave when required if they do not obtain further lawful status. The application should explain genuine plans accurately, without inventing
                  ties or denying legitimate longer-term intentions.
                </p>
              </GuideSection>

              <GuideSection id="sp-8" n={8} title="Post-graduation work permit (PGWP)">
                <p>
                  A Post-Graduation Work Permit (PGWP) is a work permit that allows eligible graduates of designated learning institutions to gain Canadian work
                  experience after completing their studies. Receiving a study permit or graduating from a DLI does not automatically qualify you for a PGWP:
                  the specific school, program and study record must meet the applicable requirements.
                </p>
                <p>
                  Before accepting your admission offer, confirm the program’s credential, duration, delivery format and PGWP eligibility. Graduates must also
                  meet applicable language and field-of-study requirements. Bachelor’s, master’s and doctoral degree graduates are exempt from the
                  field-of-study requirement, but must still satisfy the other eligibility criteria. Some non-degree programs must be in an eligible field of
                  study.
                </p>
                <p>
                  A PGWP may be issued for up to three years, depending on the program and other requirements, including passport validity. Eligible graduates
                  generally have up to 180 days after receiving confirmation of program completion to apply. Full-time study, authorized leave, part-time
                  sessions and school changes can affect eligibility. Working while waiting for a PGWP decision is subject to separate conditions, including
                  having a valid study permit when applying and meeting applicable off-campus work requirements. See{" "}
                  <Ext href={`${IRCC}/study-canada/work/after-graduation/after-you-apply.html`}>IRCC’s instructions after applying for a PGWP</Ext>.
                </p>
                <p>
                  Students who intend to work after graduation should check eligibility before committing to a program and review it again before applying. Our{" "}
                  <Ext href={`${AM}/post-graduation-work-permit-pgwp-open-work-permit-in-canada/`}>Post-Graduation Work Permit (PGWP) in Canada</Ext> guide
                  addresses these requirements in detail.
                </p>
              </GuideSection>

              <GuideSection id="sp-9" n={9} title="Maintaining your student status">
                <Sub id="sp-9-1">9.1 Extensions and maintained status</Sub>
                <p>
                  Apply to extend your study permit before your current authorization ends; IRCC recommends applying at least 30 days before expiry. If you
                  submit an eligible, complete application before expiry and remain in Canada, you may continue studying under the same conditions while IRCC
                  processes it. This is called maintained status. An incomplete application returned by IRCC is generally treated as never submitted and does
                  not preserve maintained status.
                </p>
                <p>
                  The printed expiry date is not the only event that can end a study permit’s validity. Section 222 of the IRPR addresses completion, expiry,
                  cancellation and loss of enrolment at the named DLI. Completing studies can make a permit invalid 90 days later even if a later expiry date
                  is printed on it. Stopping enrolment can have different consequences and should not be treated as an automatic 90-day grace period.
                </p>
                <Sub id="sp-9-2">9.2 Academic progress and interruptions</Sub>
                <p>
                  During your studies, remain enrolled at the DLI named on your study permit and actively pursue your studies, subject to applicable
                  exceptions. Keep records of your enrolment, academic progress and any approved leave. If you need an extension, explain any suspension,
                  reduced course load, interrupted terms or delayed completion.
                </p>
                <Callout icon={Info} title="Working while studying">
                  <p>
                    Eligible students may work off campus for up to 24 hours per week during regular academic sessions and unlimited hours during scheduled
                    breaks, provided they meet all applicable requirements. You must not begin working before your program starts. Eligibility generally
                    depends on full-time enrolment in a qualifying program, your permit conditions and a Social Insurance Number (SIN). See{" "}
                    <Ext href={`${IRCC}/study-canada/work/work-off-campus.html`}>IRCC’s off-campus work rules</Ext>.
                  </p>
                </Callout>
                <p className="mt-6">
                  IRCC recognizes certain authorized leaves of up to 150 days, but this is not a universal entitlement to stop studying. The circumstances,
                  school authorization and supporting records matter. Students generally cannot work on or off campus under student work provisions during
                  such a leave. Separate work authorization must be assessed on its own terms.
                </p>
                <p>
                  Our comprehensive article on{" "}
                  <Ext href={`${AM}/study-permit-extension-refusal-academic-suspension-actively-pursue-studies/`}>
                    Academic Suspension and Failure to Actively Pursue Studies
                  </Ext>{" "}
                  examines these concerns in greater detail.
                </p>
                <Sub id="sp-9-3">9.3 Changing schools or programs</Sub>
                <p>
                  Planning to transfer to another college or university? Under current IRCC rules, changing a post-secondary DLI normally requires applying
                  for a new study permit using the extension process. You generally must receive the new permit before starting at the new school, unless a
                  specific exception applies. Simply updating your online account is not enough.
                </p>
                <p>
                  A change of program at the same institution is a different situation. Whether any new authorization is required depends on the existing
                  permit, level of study and other applicable conditions. The student should also consider PAL/TAL requirements and the possible consequences
                  for PGWP eligibility. Consult <Ext href={`${IRCC}/study-canada/change-schools.html`}>IRCC’s guidance on changing schools or programs</Ext>{" "}
                  before making the change.
                </p>
                <Sub id="sp-9-4">9.4 Restoration after losing status</Sub>
                <p>
                  If your temporary resident status expires, you may be eligible to apply for restoration within 90 days after losing status. This is not an
                  automatic right: you must meet the applicable legal requirements, and some breaches of study permit conditions may prevent restoration under
                  subsection 182(2) of the IRPR.
                </p>
                <p>
                  A restoration application does not itself restore status or generally authorize continued study or work while a decision is pending. An
                  unsuccessful restoration application or reconsideration request does not automatically restart the original restoration period. Our
                  comprehensive article on{" "}
                  <Ext href={`${AM}/study-permit-maintained-status-restoration-90-day-deadline/`}>Maintained Status, Restoration and the 90-Day Deadline</Ext>{" "}
                  explains these requirements and the importance of reviewing the applicant’s complete immigration history.
                </p>
              </GuideSection>

              <GuideSection id="sp-10" n={10} title="Common reasons for refusal">
                <p>
                  A study permit refusal can relate to your study purpose, financial evidence, academic background, temporary intent, immigration compliance
                  or missing documents. Sometimes several concerns appear together. Understanding the officer’s actual reasons is the first step toward
                  deciding what to do next.
                </p>
                <p>
                  A&amp;M has developed detailed legal resources on the common refusal grounds below. Each resource explains the issue, relevant immigration
                  law, Federal Court decisions and potential supporting evidence.
                </p>
                <div className="[&_tbody_th_a]:font-semibold [&_tbody_th_a]:text-primary-700 [&_tbody_th_a]:underline">
                  <DataTable
                    title="Common Study Permit Refusal Concerns"
                    mobile="stack"
                    headers={["Refusal concern", "What our comprehensive article covers"]}
                    mobileLabels={["Refusal concern", ""]}
                    rows={rowsOf(
                      (
                        [
                          ["Financial Resources, Source of Funds and Sponsorship", "study-permit-refusal-financial-resources-source-of-funds", "Financial requirements, liquid funds, assets, bank statements, sources of income, financial sponsorship, tuition payments and funding throughout the proposed studies."],
                          ["Home-Country Ties and Temporary Intent", "study-permit-refusal-home-country-ties-temporary-intent", "Family, employment, business and property ties, accompanying family members, residence in a third country, minor applicants and dual intent."],
                          ["Academic Progression and Educational Objectives", "study-permit-refusal-academic-progression-educational-objectives", "Lower-level qualifications, repeated education, career changes, mature applicants and the importance of a comprehensive study plan."],
                          ["Career Benefits, Education Costs and Choosing Canada", "study-permit-refusal-career-benefits-education-costs-choosing-canada", "Professional development, employment opportunities, program selection, educational costs and comparison with available educational alternatives."],
                          ["Low Grades, Missing Transcripts and Study Gaps", "study-permit-refusal-low-grades-missing-transcripts-study-gaps", "Previous academic performance, incomplete qualifications, missing academic documents, preparatory studies and readiness to return to education."],
                          ["Academic Suspension and Failure to Actively Pursue Studies", "study-permit-extension-refusal-academic-suspension-actively-pursue-studies", "Academic probation, suspension, authorized leave, medical and financial interruptions, enrolment requirements and immigration compliance."],
                          ["Changing Schools or Programs in Canada", "changing-schools-programs-canada-study-permit", "Changing designated learning institutions, academic transitions, study permit requirements, provincial documentation and transfer-related refusal risks."],
                          ["Maintained Status, Restoration and the 90-Day Deadline", "study-permit-maintained-status-restoration-90-day-deadline", "Study permit extensions, maintained status, incomplete applications, loss of status, restoration eligibility and applicable deadlines."],
                          ["Admission, PALs, CAQs, Passports and Document Errors", "study-permit-refusal-loa-pal-caq-passport-document-errors", "Letters of acceptance, admission verification, provincial and territorial attestation letters, passport validity, translations and incomplete documentation."],
                          ["Immigration History, Non-Compliance and Misrepresentation", "study-permit-refusal-immigration-history-misrepresentation", "Previous visa refusals, unauthorized work or study, immigration violations, disclosure obligations, misrepresentation and procedural fairness letters."],
                        ] as const
                      ).map(([label, slug, text]) => [
                        <Ext key={slug} href={`${AM}/${slug}/`}>
                          {label}
                        </Ext>,
                        text,
                      ]),
                    )}
                  />
                </div>
                <Sub id="sp-10-1">10.1 Other refusal and processing concerns</Sub>
                <p>
                  Study permit applications may also encounter difficulties where applicants fail to provide required biometrics, medical examinations, police
                  certificates, supporting documents or responses to IRCC within the applicable deadlines. Depending on the circumstances, these issues may
                  result in an application being returned or refused.
                </p>
                <p>
                  Separate legal concerns, including <Ext href={`${AM}/criminal-inadmissibility-visitors-students-workers-new-immigrants/`}>criminal</Ext>,{" "}
                  <Ext href={`${AM}/grounds-for-inadmissibility-health-grounds/`}>medical</Ext>, security and other grounds of inadmissibility, may also affect
                  study permit eligibility. These issues require an individualized legal assessment beyond the applicant’s educational purpose and financial
                  capacity. For further information, read our article on <Ext href={`${AM}/inadmissibility/`}>Inadmissibility in Canada</Ext>. Applicants who
                  receive a <Ext href={`${AM}/procedural-fairness-letter-due-to-inadmissibility/`}>Procedural Fairness Letter Due to Inadmissibility</Ext> may
                  also refer to our dedicated article on responding to such concerns.
                </p>
              </GuideSection>

              <GuideSection id="sp-11" n={11} title="What to do about a refusal">
                <Sub id="sp-11-1">11.1 Before submitting an application</Sub>
                <p>
                  Before submitting or reapplying, identify the issues in your particular case. A program-choice concern needs an educational explanation; a
                  financial concern may need additional evidence of the source or availability of funds; an immigration status issue may require a different
                  application route.
                </p>
                <LabelledList
                  items={[
                    ["Review your history", "Compare your new plan with earlier applications, refusal reasons and status records."],
                    ["Explain the concern", "Show how your studies, funding or personal circumstances address the issue."],
                    ["Provide supporting evidence", "Include reliable documents for your admission, funds, employment, leave or career plans."],
                    ["Resolve inconsistencies", "Explain any differences in dates, program choices, finances or previous answers."],
                    ["Check legal eligibility", "Confirm the correct application route, current requirements and any applicable exceptions."],
                    ["Organize your application", "Present a clear timeline, consistent explanations and accessible evidence."],
                  ]}
                />
                <p className="mt-6">
                  The particular documents and legal arguments depend on the facts. An application should make its strongest points easy to find while still
                  addressing information that could reasonably affect the decision.
                </p>
                <Sub id="sp-11-2">11.2 After a refusal</Sub>
                <p>
                  If your application is refused, start with the refusal letter, officer decision notes (where provided), your original application and any
                  IRCC correspondence. Global Case Management System (GCMS) notes can provide further information. Do not wait for notes if doing so would
                  cause you to miss a judicial review deadline.
                </p>
                <DataTable
                  title="Options After a Study Permit Refusal"
                  mobile="stack"
                  headers={["Option", "When it may be appropriate", "Important limit"]}
                  rows={rowsOf([
                    ["A new application", "Material evidence, eligibility or the study plan can be improved, and the applicant remains eligible to apply.", "Repeating the same application may leave the original concern unresolved. New fees and current requirements apply."],
                    ["A reconsideration request", "There is a specific factual, legal, administrative or fairness issue, or another persuasive reason for reopening.", "Reopening is discretionary. The request does not automatically suspend other deadlines or restore status."],
                    ["Federal Court judicial review", "There may be an unreasonable decision or an unfair process that warrants a court challenge.", "The Court generally reviews the existing record, subject to exceptions. A successful challenge usually leads to a new decision, not an order granting a permit."],
                  ])}
                />
                <p>
                  These options may need to be considered together. Under section 72 of the IRPA, an application for leave and judicial review normally must be
                  filed and served within 15 days for a matter arising in Canada or 60 days for a matter arising outside Canada. The period runs from
                  notification of the decision or when the applicant otherwise becomes aware of it. The legal classification of the matter must be assessed;
                  the applicant’s physical location alone is not the test. A request for reconsideration does not automatically extend those deadlines.
                </p>
                <p>
                  An officer is not generally required to invite further evidence whenever an application fails to establish a requirement. A duty to provide
                  an opportunity to respond may arise in other circumstances, including certain credibility or undisclosed adverse-information concerns. Our
                  resources on <Ext href={`${AM}/reconsideration-for-a-refused-application/`}>reconsideration after an immigration refusal</Ext>,{" "}
                  <Ext href={`${AM}/judicial-review-appeal/`}>judicial review</Ext> and{" "}
                  <Ext href={`${AM}/ircc-procedural-fairness-letter-pfl/`}>procedural fairness letters</Ext> explain these distinct issues.
                </p>
              </GuideSection>

              <GuideSection id="sp-12" n={12} title="Lessons from Federal Court decisions">
                <p>
                  Federal Court decisions can help explain why an officer’s assessment was reasonable or unreasonable and what evidence mattered. The cases below
                  are public judgments, not A&amp;M client success stories. A judgment setting aside a refusal does not mean that a study permit was
                  subsequently approved.
                </p>
                <Sub id="sp-12-1">12.1 Additional study can have a clear purpose</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/akram-v-canada-citizenship-and-immigration-2025-fc-963-study-permit-refusal-set-aside-where-officer-ignored-the-practical-value-of-the-proposed-program/`}>
                    Akram v. Canada, 2025 FC 963
                  </Ext>{" "}
                  (paras. 3-5), the applicant explained how practical training would complement his engineering degree and work. The Court found that the
                  officer’s conclusion about illogical progression did not address that explanation.{" "}
                  <Ext href={`${AM}/sagibo-v-canada-citizenship-and-immigration-2023-fc-1118-study-permit-refusal-set-aside-where-officer-ignored-detailed-career-progression-evidence/`}>
                    Sagibo v. Canada, 2023 FC 1118
                  </Ext>{" "}
                  (paras. 7-15) similarly concerned a diploma intended to add distinct learning and support career advancement after an earlier degree.
                </p>
                <p>
                  These cases support explaining the actual benefit of the proposed education. They do not establish that every diploma after a degree must be
                  accepted.
                </p>
                <Sub id="sp-12-2">12.2 Career benefits must be assessed against the evidence</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/mohammad-abadi-v-canada-citizenship-and-immigration-2025-fc-1637-study-permit-refusal-set-aside-after-officer-ignored-applicants-well-documented-study-plan-and-career-advancement-evidence/`}>
                    Mohammad Abadi v. Canada, 2025 FC 1637
                  </Ext>{" "}
                  (paras. 7-12), the Court recognized that parts of the study plan were generic, but found that the officer failed to engage with specific
                  employer evidence linking the studies to a new role and improved compensation. In{" "}
                  <Ext href={`${AM}/case-qaffari-v-canada-citizenship-and-immigration-2026-fc-228-study-permit-refusal-set-aside-for-failing-to-engage-with-program-benefit-evidence/`}>
                    Qaffari v. Canada, 2026 FC 228
                  </Ext>{" "}
                  (paras. 10-13), the Court confirmed that officers may assess program benefits, while requiring a meaningful response to the applicant’s
                  explanation and promotion evidence.
                </p>
                <p>
                  The important distinction is between a supported assessment and an unexplained conclusion. A claim that a program will improve career
                  prospects needs a clear explanation and supporting evidence.
                </p>
                <Sub id="sp-12-3">12.3 Mature applicants and the cost of education require context</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/caianda-v-canada-citizenship-and-immigration-2019-fc-218-study-permit-refusal-set-aside-where-officer-unreasonably-questioned-career-progression-and-cost-of-canadian-education/`}>
                    Caianda v. Canada, 2019 FC 218
                  </Ext>{" "}
                  (paras. 4-5), a mature applicant explained why he was returning to an earlier educational goal and demonstrated that he could afford the
                  studies. The Court rejected the officer’s reasoning about progression and cost.
                </p>
                <p>
                  By contrast,{" "}
                  <Ext href={`${AM}/aderoju-v-canada-citizenship-and-immigration-2024-fc-1133-study-permit-refusal-upheld-for-lack-of-educational-rationale/`}>
                    Aderoju v. Canada, 2024 FC 1133
                  </Ext>{" "}
                  (paras. 7-10) upheld a refusal where the evidence did not sufficiently establish the program’s rationale. Cost, potential benefit and
                  available alternatives could reasonably be considered in that case. Together, the decisions show why the explanation and supporting record
                  matter.
                </p>
                <Sub id="sp-12-4">12.4 Temporary intent requires an individual assessment</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/abdul-samad-v-canada-citizenship-and-immigration-2025-fc-1408-study-permit-refusal-set-aside-where-officer-ignored-evidence-of-the-applicants-long-term-residence-abroad/`}>
                    Abdul Samad v. Canada, 2025 FC 1408
                  </Ext>{" "}
                  (paras. 5-9), the officer relied on conditions in Afghanistan without adequately addressing the applicant’s established life and intended
                  return to Kuwait. In{" "}
                  <Ext href={`${AM}/golmohammadi-v-canada-citizenship-and-immigration-2026-fc-428-minor-applicant-study-permit-refusal-sets-aside-for-ignoring-detailed-study-plans-and-mischaracterizing-family-ties/`}>
                    Golmohammadi v. Canada, 2026 FC 428
                  </Ext>{" "}
                  (paras. 11-15), the officer failed to engage with the children’s study plans and evidence that close family members remained in Iran.
                </p>
                <p>
                  These judgments illustrate why a complete account of residence, family composition and future plans is more useful than assumptions based on
                  nationality or accompanying relatives.
                </p>
                <Sub id="sp-12-5">12.5 Academic concerns need an explanation</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/khan-v-canada-citizenship-and-immigration-2025-fc-276-well-documented-pakistani-applicants-statement-of-purpose-can-rebut-assumptions-about-study-progression/`}>
                    Khan v. Canada, 2025 FC 276
                  </Ext>{" "}
                  (paras. 1-4), the Court found the officer’s conclusions about academic performance, progression and local alternatives unjustified on the
                  record. This does not remove the need for transcripts or an explanation of academic difficulties. It shows that an adverse conclusion must
                  have a reasonable basis in the evidence.
                </p>
                <Sub id="sp-12-6">12.6 Financial evidence must be both adequate and correctly understood</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/ugoeke-v-canada-citizenship-and-immigration-2025-fc-881-study-permit-refusal-set-aside-after-officer-misinterpreted-evidence-of-available-investment-funds/`}>
                    Ugoeke v. Canada, 2025 FC 881
                  </Ext>{" "}
                  (paras. 3-5), the officer treated investment funds as unavailable even though they matured before the intended program start. That mistake
                  could have affected the outcome, so the refusal was set aside.
                </p>
                <p>
                  In{" "}
                  <Ext href={`${AM}/najaran-v-canada-citizenship-and-immigration-2024-fc-541-study-permit-and-accompanying-spousal-open-work-permit-refusal-upheld-for-failure-to-establish-sufficient-financial-resources/`}>
                    Najaran v. Canada, 2024 FC 541
                  </Ext>{" "}
                  (paras. 2-8), the Court upheld the financial assessment. The evidence did not adequately connect the claimed sources of funds to the account
                  being relied upon, and a family support commitment lacked corroboration. A substantial balance did not resolve those gaps.
                </p>
                <Sub id="sp-12-7">12.7 Overlooked documents and inconsistent reasons can matter</Sub>
                <p>
                  In{" "}
                  <Ext href={`${AM}/umar-v-canada-citizenship-and-immigration-2022-fc-539-study-permit-refusal-set-aside-where-officer-contradicted-record-on-study-plan-and-transcripts/`}>
                    Umar v. Canada, 2022 FC 539
                  </Ext>{" "}
                  (paras. 6-11), the officer said that a study plan and transcripts were missing even though they were in the record, while also commenting on
                  the applicant’s grades. The contradictory assessment was unreasonable. A challenge should identify the particular document, what it
                  established and how the error affected the decision.
                </p>
                <Sub id="sp-12-8">12.8 Compliance and deadlines remain essential</Sub>
                <p>
                  <Ext href={`${AM}/badiru-v-canada-citizenship-and-immigration-2024-fc-1157-where-student-did-not-study-for-more-than-150-days-leads-to-study-permit-refusal/`}>
                    Badiru v. Canada, 2024 FC 1157
                  </Ext>{" "}
                  (paras. 13-28) upheld an extension refusal involving a year of non-attendance and explanations not provided to the officer.{" "}
                  <Ext href="https://www.canlii.org/en/ca/fct/doc/2025/2025fc417/2025fc417.html">Haruna v. Canada, 2025 FC 417</Ext> (paras. 24-29) upheld the
                  refusal of a later restoration application filed outside the applicable period; an earlier incorrect statement about the status date did not
                  overcome the statutory requirement.
                </p>
                <p>
                  These decisions are a reminder to address compliance problems and deadlines promptly. A compelling personal account must still be connected
                  to the available legal route.
                </p>
                <Callout icon={Scale}>
                  <p>
                    Further decisions are available in our <Ext href={`${AM}/category/case-law-study-permit/`}>study permit case law library</Ext>. We select
                    authorities for their relevance to the applicant’s actual circumstances, including decisions that identify weaknesses a submission needs
                    to address.
                  </p>
                </Callout>
              </GuideSection>

              <GuideSection id="sp-13" n={13} title="Frequently asked questions">
                <div className="not-prose divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
                  {faqs.map((f) => (
                    <details key={f.q} className="group">
                      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 font-display text-[1.05rem] font-semibold text-ink hover:bg-mist sm:px-5 [&::-webkit-details-marker]:hidden">
                        <span className="flex-1">{f.q}</span>
                        <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-primary-700 transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="px-4 pb-5 text-[0.95rem] leading-relaxed text-ink/85 sm:px-5 sm:text-base [&_a]:font-semibold [&_a]:text-primary-700 [&_a]:underline">
                        {f.a}
                      </div>
                    </details>
                  ))}
                </div>
              </GuideSection>

              <GuideSection id="sp-14" n={14} title="Our successful study permit cases">
                <p>
                  Our legal team has assisted with successful study permit applications involving earlier refusals, career transitions, professional studies,
                  academic interruptions, extensions and restoration. These cases illustrate the different circumstances that an individualized study plan and
                  supporting evidence may need to address.
                </p>
                <p>
                  Read <Ext href={`${AM}/successful-study-permit-cases/`}>Our Successful Study Permit Cases</Ext> for selected examples of how our office
                  presented applicants’ educational objectives, personal circumstances and supporting evidence. The examples are part of our broader work and
                  do not represent a complete list of approvals.
                </p>
                <p>Every application turns on its own facts and the rules that apply to it. Previous successes do not guarantee future results.</p>
              </GuideSection>

              <section aria-labelledby="sp-15" className="scroll-mt-28">
                <div className="rounded-2xl bg-primary-700 p-6 text-white sm:rounded-3xl sm:p-10">
                  <h2 id="sp-15" className="flex scroll-mt-28 items-start gap-3 text-2xl leading-tight font-bold sm:text-3xl">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-base text-primary-700 sm:mt-1 sm:size-9">
                      15
                    </span>
                    <span>Plan your studies with CanEdu Pathway</span>
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-white/90 sm:text-lg [&_a]:font-semibold [&_a]:text-white [&_a]:underline">
                    <p>
                      Your study permit application is an important part of your education and future plans. Whether you are selecting your first Canadian
                      study program, applying after admission or seeking advice after a refusal, CanEdu helps you understand your options and prepare for the
                      next step.
                    </p>
                    <p>
                      Through our legal advisor, Dr. Muhammad Abrar, founder of <Ext href={`${AM}/`}>A&amp;M Canadian Immigration Law Corporation</Ext>, our
                      legal team provides individualized immigration assessments, detailed SOP preparation, financial evidence review and professional legal
                      submissions. We help students understand the requirements of their study permit, PGWP and potential future permanent residence options.
                      No application outcome or permanent residence pathway is guaranteed.
                    </p>
                    <p>
                      <Ext href={`${AM}/contact-us/`}>Contact A&amp;M Canadian Immigration Law Corporation</Ext> for professional assistance with your study
                      permit application or refusal.
                    </p>
                  </div>
                  <Button href="/contact" variant="white" size="lg" className="mt-8 w-full sm:w-auto">
                    Speak to an Advisor
                  </Button>
                </div>
              </section>

              {/* Sources */}
              <details className="group rounded-2xl border border-line bg-white p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                  <FileCheck2 aria-hidden="true" className="size-6 text-primary-600" />
                  <h2 className="text-xl font-bold text-ink sm:text-2xl">Sources</h2>
                  <span className="ml-auto text-sm font-semibold text-primary-700 group-open:hidden">Show all {sources.length}</span>
                  <span className="ml-auto hidden text-sm font-semibold text-primary-700 group-open:inline">Hide</span>
                </summary>
                <ul className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                  {sources.map(([label, url]) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-medium text-primary-700 underline underline-offset-2">
                        {label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </Container>
      </section>

      <GuideContentsButton items={toc} watchId="guide-toc" />
      <LeadFormSection />
    </>
  );
}
