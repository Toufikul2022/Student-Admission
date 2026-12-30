import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BookOpenCheck, Briefcase, Building2, CalendarClock, FileCheck2, Gavel, Info, Lightbulb, RefreshCcw, School, Send } from "lucide-react";
import { PhotoHero } from "@/components/ui/PhotoHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/home/Faq";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { GuideContentsButton } from "@/components/ui/GuideContentsButton";
import { StudyPermitSharesChart } from "@/components/charts/StudyPermitSharesChart";
import { CitizenshipTable, FieldsTable, UniversitiesTable } from "@/components/charts/DataTables";
import { ViewTabs } from "@/components/charts/ViewTabs";

const PATH = "/admission-in-canada";
const TITLE = "Admission in Canada";
const DESCRIPTION =
  "Choose a Canadian university and program with your future in mind, plan for work after graduation and permanent residence, and build a stronger study permit application.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, type: "article" });

/** External link that opens in a new tab. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const IRCC = "https://www.canada.ca/en/immigration-refugees-citizenship/services";

function InfoCard({ icon: Icon, title, children }: { icon: typeof Info; title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 sm:p-6">
      <Icon aria-hidden="true" className="size-7 text-primary-600 sm:size-8" strokeWidth={1.75} />
      <h4 className="mt-3 text-lg font-bold text-ink">{title}</h4>
      <div className="mt-2 leading-relaxed text-ink/80">{children}</div>
    </div>
  );
}

function Section({ id, title, children, grey, border }: { id: string; title: string; children: ReactNode; grey?: boolean; border?: boolean }) {
  return (
    <section aria-labelledby={id} className={`${grey ? "bg-mist" : ""} ${border ? "border-t border-line" : ""} py-12 sm:py-20`}>
      <Container className="max-w-5xl">
        <SectionHeading id={id} title={title} underline />
        <div className="prose-guide">{children}</div>
      </Container>
    </section>
  );
}

const faqs = [
  {
    q: "Can my family come with me?",
    a: "Your spouse, common-law partner, or children may be able to accompany you if they meet the requirements that apply to them. A partner may qualify for an open work permit if you have a valid study permit and are in an eligible program, such as a doctoral program, a master's program lasting at least 16 months, or certain professional programs. Children have separate rules based on their circumstances.",
  },
  {
    q: "Can I change schools or programs?",
    a: "If you're in Canada and want to transfer to another post-secondary DLI, you generally need to apply to extend your current study permit and receive a new permit before starting at the new school. If you're changing programs at the same school, check your permit conditions and whether you'll need an extension.",
  },
  {
    q: "Can I apply for permanent residence later?",
    a: "Yes. Canadian immigration law recognizes dual intent. You can apply to study in Canada while hoping to become a permanent resident in the future. You must still satisfy the officer that you'll leave at the end of your authorized stay if you haven't obtained permission to remain.",
  },
];

const sources: [string, string][] = [
  ["IRCC's study permit document requirements", `${IRCC}/study-canada/study-permit/get-documents.html`],
  ["Statistics Canada's research on work placements", "https://www150.statcan.gc.ca/n1/pub/75-006-x/2020001/article/00003-eng.htm"],
  ["Statistics Canada's graduate outcomes study", "https://www150.statcan.gc.ca/n1/pub/75-006-x/2025001/article/00002-eng.htm"],
  ["Check PGWP eligibility", `${IRCC}/study-canada/work/after-graduation/eligibility.html`],
  ["Review IRCC's Express Entry occupation categories", `${IRCC}/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html`],
  ["IRCC's study permit overview", `${IRCC}/study-canada/study-permit.html`],
  ["IRCC's study permit eligibility requirements", `${IRCC}/study-canada/study-permit/eligibility.html`],
  ["IRCC's designated learning institution list", `${IRCC}/study-canada/study-permit/prepare/designated-learning-institutions-list.html`],
  ["Study permit regulations and the short-course exemption", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-188.html"],
  ["Study permit issuance requirements", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2002-227/section-216.html"],
  ["Provincial and territorial attestation letters and Quebec requirements", `${IRCC}/study-canada/study-permit/get-documents/provincial-attestation-letter.html`],
  ["Current proof-of-funds requirements", `${IRCC}/study-canada/study-permit/get-documents/financial-support.html`],
  ["IRCC's January 2024 funding announcement (historical reference)", "https://www.canada.ca/en/immigration-refugees-citizenship/news/2023/12/revised-requirements-to-better-protect-international-students.html"],
  ["Where and how to apply for a study permit", `${IRCC}/study-canada/study-permit/apply.html`],
  ["IRCC's processing time estimates", `${IRCC}/application/check-processing-times.html`],
  ["After you apply for a study permit", `${IRCC}/study-canada/study-permit/after-apply-next-steps.html`],
  ["Prepare to arrive in Canada", `${IRCC}/study-canada/study-permit/prepare-arrival.html`],
  ["Visitor visas for Canada", `${IRCC}/visit-canada/apply-visitor-visa.html`],
  ["IRCC's electronic travel authorization guidance", `${IRCC}/visit-canada/eta.html`],
  ["A&M's electronic travel authorization guide", "https://amcaim.ca/electronic-travel-authorization-eta-canada/"],
  ["IRCC's study permit conditions", `${IRCC}/study-canada/study-permit/while-you-study/study-permit-conditions.html`],
  ["Work on campus", `${IRCC}/study-canada/work/work-on-campus.html`],
  ["Work off campus", `${IRCC}/study-canada/work/work-off-campus.html`],
  ["Student work placements and internships", `${IRCC}/study-canada/work/intern.html`],
  ["Work permits for spouses and common-law partners", `${IRCC}/study-canada/work/help-your-spouse-common-law-partner-work-canada.html`],
  ["Studying in Canada as a minor", `${IRCC}/study-canada/study-permit/prepare/minor-children.html`],
  ["Changing schools or programs", `${IRCC}/study-canada/change-schools.html`],
  ["Dual intent under Canada's immigration law", "https://laws-lois.justice.gc.ca/eng/acts/I-2.5/section-22.html"],
  ["IRCC's officer decision notes", "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/officer-decision-notes.html"],
  ["IRCC's guidance on reapplying after a refusal", "https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=23&top="],
  [
    "IRCC's explanation of reconsideration for temporary residence",
    "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/report-on-super-visa-income-requirement-appeal-process-special-circumstances-temp-resident-visas.html",
  ],
  ["Judicial review under Canada's immigration law", "https://laws-lois.justice.gc.ca/eng/acts/I-2.5/section-72.html"],
  [
    "Federal Court guide to filing for leave and judicial review",
    "https://www.fct-cf.gc.ca/Content/assets/pdf/base/Federal%20Court%20-%20How%20to%20file%20an%20Application%20for%20Leave%20and%20for%20Judicial%20review%20%28Immigration%29.pdf",
  ],
  ["Contact A&M Canadian Immigration Law Corporation", "https://amcaim.ca/contact-us/"],
];

const steps = [
  {
    title: "Confirm where to apply",
    body: (
      <>
        Most international students <Ext href={`${IRCC}/study-canada/study-permit/apply.html`}>apply online from outside Canada</Ext>.
        Applications from within Canada or at a port of entry are available in limited circumstances.
      </>
    ),
  },
  {
    title: "Gather your acceptance and provincial documents",
    body: (
      <>
        Start with your <Ext href={`${IRCC}/study-canada/study-permit/get-documents.html`}>letter of acceptance</Ext> from a designated
        learning institution, a school approved by a province or territory to host international students. Most applicants also need a
        provincial or territorial attestation letter (PAL/TAL). Eligible students in degree-granting master&apos;s and doctoral programs
        at public DLIs are exempt from the PAL/TAL requirement. If you&apos;re studying in Quebec, check which Quebec Acceptance
        Certificate (CAQ) requirements apply to you.
      </>
    ),
  },
  {
    title: "Show how you'll pay for your studies",
    body: (
      <>
        Provide evidence that you can cover tuition, living expenses, and travel to and from Canada for yourself and any family members
        coming with you, without relying on a job in Canada. For applications made on or after September 1, 2026, one student applying
        outside Quebec must show <strong>CAD $23,448</strong> for first-year living expenses, plus tuition and transportation. The amount
        is higher if family members come with you. Quebec sets its own requirements. For a program longer than one year, explain how you
        plan to pay for the rest of your studies.
      </>
    ),
  },
  {
    title: "Support the information in your application",
    body: (
      <>
        Your financial evidence might include bank records, loan documents, funding letters, or proof of a sponsor&apos;s support. Use
        transcripts, employment records, or other relevant documents to back up the explanation in your study plan. Follow the{" "}
        <Ext href={`${IRCC}/study-canada/study-permit/get-documents.html`}>document checklist</Ext> for your country or territory of
        application. IRCC may require biometrics, a medical exam, or a police certificate.
      </>
    ),
  },
];

export default function AdmissionInCanadaPage() {
  return (
    <>
      <JsonLd data={articleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, datePublished: "2026-11-28", dateModified: "2026-11-28" })} />
      <PhotoHero
        src="/images/pages/admission-hero-ed28e2e3.webp"
        alt="University campus in autumn at dusk, with maple trees and a Canadian flag"
        title="Study in Canada and Plan What Comes Next"
        crumbs={[{ name: TITLE, href: PATH }]}
        cta={{ label: "Explore the guide", href: "#introduction" }}
      />

      {/* Introduction */}
      <section aria-labelledby="introduction" className="py-12 sm:py-20">
        <Container className="max-w-5xl">
          <SectionHeading id="introduction" title="Introduction" underline />
          <div className="prose-guide">
            <p className="text-lg leading-relaxed sm:text-xl">
              Planning your education in Canada requires careful consideration of the province, university and study program you choose. Each of
              these decisions can have influence on your career, post-graduation work permit and eligibility for permanent residence pathways. This
              guide helps you align your educational goals with your permanent residency plan and make each decision with confidence.
            </p>
          </div>
        </Container>
      </section>

      {/* 1. University choice */}
      <Section id="university" title="Choosing a Canadian University" grey>
        <UniversitiesTable note="International enrolments by university in 2026" />
        <p>
          An offer from a reputable Canadian university gives you a strong starting point for your study permit application. IRCC
          verifies your <Ext href={`${IRCC}/study-canada/study-permit/get-documents.html`}>letter of acceptance</Ext> with the university
          and assesses how your chosen program fits your academic background, work experience, and career goals. A well-chosen program
          gives you clear reasons to explain why you want to study in Canada.
        </p>
        <h3 id="before-applying">What You Should Know Before Applying to Canadian Universities</h3>
        <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
          <InfoCard icon={School} title="Designated Learning Institution">
            A DLI is a school that a province or territory has approved to enrol international students. All primary and secondary schools are
            DLIs. For a college or university, your school must appear on IRCC&apos;s{" "}
            <Ext href={`${IRCC}/study-canada/study-permit/prepare/designated-learning-institutions-list.html`}>DLI list</Ext>. An offer from any
            other school cannot support a study permit.
          </InfoCard>
          <InfoCard icon={FileCheck2} title="Provincial Attestation PAL/TAL">
            A PAL/TAL letter is from the province or territory where you plan to study that confirms there&apos;s space for you. It is provided by
            your designated learning institution (DLI) and is generally required when applying for a study permit. Most applicants need one.
            Master&apos;s and doctoral students at public DLIs are exempt.
          </InfoCard>
        </div>
        <p className="mt-8">
          A top Canadian university is worth considering for the quality of its programs, access to research, and connections with
          employers. Co-op placements, internships, and research projects give you opportunities to apply what you learn, build practical
          skills, and develop professional references before you graduate. Graduates who took part in work placements were more likely to
          report that their jobs were related to their studies.
        </p>
        <p>
          Statistics Canada also found that international graduates working full-time three years after graduation earned median annual
          incomes of <strong>$52,000</strong> with a bachelor&apos;s degree and <strong>$70,000</strong> with a master&apos;s degree in
          2023.
        </p>
        <p>
          At CanEdu, we&apos;ll help you choose a reputable university with a program that fits your goals and prepare a clear,
          well-documented study permit application. We&apos;ll help you build a study plan that explains why you chose that university,
          how the program builds on your previous education or work experience, and how it supports your career goals. We&apos;ll also
          review your supporting documents alongside your study plan so they present a consistent, well-supported case for approval.
        </p>
      </Section>

      {/* 2. Program and future */}
      <Section id="program" title="Choose a Program With Your Future in Mind">
        <FieldsTable note="International graduates by field of study in 2026" />
        <p>
          Eligible fields of study for post-graduation work permits (PGWP) are linked to certain jobs in long-term shortage in Canada and may
          change based on Canadian labour market needs. International students should therefore consider labour market demand and PGWP
          eligibility when selecting a study program.
        </p>
        <h3>Post-Graduation Work Permit (PGWP)</h3>
        <p>
          If you want to work in Canada after graduation, start planning before you enrol. A{" "}
          <Ext href={`${IRCC}/study-canada/work/after-graduation/eligibility.html`}>post-graduation work permit (PGWP)</Ext> gives eligible
          graduates the opportunity to gain Canadian work experience. When that experience meets the requirements of a permanent residence
          (PR) pathway, it counts toward your eligibility. It is important to check the exact program you&apos;re considering, since schools
          approved to accept international students also offer programs that are ineligible for a PGWP.
        </p>
        <h3>Connect Your Career Plans to Permanent Residence</h3>
        <p>
          Canada uses its immigration programs to respond to labour shortages. Through targeted PR pathways, Canada prioritizes eligible
          candidates with qualifying work experience in specific occupations, including roles in health care, skilled trades, education and
          science and technology. Each pathway has its own requirements, so it&apos;s worth knowing which jobs your program prepares you for
          and what it takes to enter those careers.
        </p>
        <p>
          At CanEdu, we&apos;ll take the time to understand your background and use our experience with applications to guide you.
          We&apos;ll help you find the fields of study and provinces that best suit your goals, check the PGWP eligibility of the programs
          you&apos;re considering and provide career advising you&apos;ll need for the PR pathway you want to pursue. You&apos;ll know what to
          look for before choosing a program and which requirements to complete as you approach graduation.
        </p>

        <h3 id="working">Working While Studying</h3>
        <div className="not-prose mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
          <InfoCard icon={Building2} title="On campus">
            Eligible students can <Ext href={`${IRCC}/study-canada/work/work-on-campus.html`}>work on campus</Ext> without a separate work
            permit or an IRCC hourly cap.
          </InfoCard>
          <InfoCard icon={Briefcase} title="Off campus">
            Eligible students can work up to 24 hours per week during regular academic terms and unlimited hours during school-scheduled
            breaks if they meet IRCC&apos;s conditions.
          </InfoCard>
          <InfoCard icon={BookOpenCheck} title="Co-op and internships">
            Since April 1, 2026, eligible post-secondary students can complete required, school-approved placements without a separate
            co-op work permit. Secondary students still need a co-op work permit for these placements.
          </InfoCard>
          <InfoCard icon={CalendarClock} title="Studying part time">
            A reduced course load can affect your ability to work and your PGWP eligibility. An exception may apply in your final semester if
            you studied full time in earlier semesters and meet the other requirements.
          </InfoCard>
        </div>
        <p className="not-prose mt-6 flex gap-3 rounded-xl border-l-4 border-primary-600 bg-white p-4 text-[0.95rem] leading-relaxed text-ink shadow-card sm:text-base">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
          <span>
            <strong>Note:</strong> Before accepting an offer, confirm your school is a{" "}
            <a
              href={`${IRCC}/study-canada/study-permit/prepare/designated-learning-institutions-list.html`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-700 underline"
            >
              designated learning institution (DLI)<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </span>
        </p>
      </Section>

      {/* 3. Study permit */}
      <Section id="study-permit" title="Study Permit Application" border>
        <p>
          A <Ext href={`${IRCC}/study-canada/study-permit.html`}>study permit</Ext> is the document Immigration, Refugees and Citizenship
          Canada (IRCC) issues to authorize you to study in Canada. Most students apply before travelling. If your entire course lasts six
          months or less and you can complete it within your authorized stay, you may qualify for an exemption.
        </p>
        <ViewTabs
          label="Study permit holders by citizenship: choose graph or table"
          views={[
            { name: "Graph", content: <StudyPermitSharesChart caption="Study permit holders by citizenship in 2026" /> },
            { name: "Table", content: <CitizenshipTable note="Study permit holders by citizenship in 2026" /> },
          ]}
        />
        <h3>Study Permit Assessment</h3>
        <p>
          A country&apos;s study permit results provide context, but they cannot tell you how IRCC will decide your application. IRCC will
          assess your application on its own merits. An unclear purpose of study, insufficient proof of funds, or concerns about whether
          you&apos;ll leave Canada when your authorized stay ends are grounds for refusal. Missing or inconsistent documents make those
          concerns harder to resolve.
        </p>
        <p>
          A strong Statement of Purpose (SOP), also called a study plan, explains why your chosen Canadian program is the right one for you.
          It shows how the program builds on your education, supports your career and offers something specific compared with similar
          programs at home.
        </p>
        <p>
          At <Ext href="https://amcaim.ca/contact-us/">A&amp;M Canadian Immigration Law Corporation</Ext>, our team is led by Dr. Muhammad
          Abrar, an immigration lawyer, author, and former university lecturer with a PhD in Law and years of experience analyzing data.
          We&apos;ll tailor your study plan to your circumstances, cross-check it against your supporting documents, and address
          inconsistencies before you submit. We&apos;ve helped many clients secure approval for their Canadian study permits and earned a
          4.9 out of 5 rating from nearly 1,500 reviews.
        </p>

        <h3>Application Requirements</h3>
        <ol className="not-prose mt-6 space-y-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-2xl border border-line bg-white p-4 sm:gap-4 sm:p-6">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white sm:size-10 sm:text-base">
                {i + 1}
              </span>
              <div className="prose-guide [&_a]:text-primary-700">
                <h4 className="text-lg font-bold text-ink">{s.title}</h4>
                <p className="mt-1">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8">
          Pay the required fees when you apply and watch for messages from IRCC.{" "}
          <Ext href={`${IRCC}/application/check-processing-times.html`}>Processing times</Ext> vary, and requests for additional information
          or checks can affect when you receive a decision.
        </p>
        <p>
          If IRCC approves your application from outside Canada, you&apos;ll receive a{" "}
          <Ext href={`${IRCC}/study-canada/study-permit/after-apply-next-steps.html`}>port-of-entry letter of introduction</Ext>. Depending
          on your nationality and how you travel, IRCC will also issue a <Ext href={`${IRCC}/visit-canada/apply-visitor-visa.html`}>visitor visa</Ext>{" "}
          or an <Ext href="https://amcaim.ca/electronic-travel-authorization-eta-canada/">electronic travel authorization (eTA)</Ext> if
          required. Bring your letter and{" "}
          <Ext href={`${IRCC}/study-canada/study-permit/prepare-arrival.html`}>travel documents</Ext> so the border officer can confirm you
          meet the entry requirements and issue your study permit.
        </p>
      </Section>

      {/* 4. FAQ */}
      <div className="border-t border-line bg-mist">
        <Faq faqs={faqs} title="Frequently Asked Questions" id="admission-faq" />
      </div>

      {/* 5. Refusal */}
      <Section id="refusal" title="Study Permit Refusals">
        <p>
          Read the refusal letter and any{" "}
          <Ext href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/officer-decision-notes.html">
            officer decision notes
          </Ext>{" "}
          that IRCC provides. The reasons will help you decide whether to submit a new application with evidence that addresses the
          concerns or seek legal advice about the decision.
        </p>
        <div className="not-prose mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          <InfoCard icon={Send} title="Reapplying">
            If you have new or clearer information, address the specific reasons for refusal in your new application.
          </InfoCard>
          <InfoCard icon={RefreshCcw} title="Reconsideration">
            If you believe there was a clear error, you can ask IRCC to reconsider. IRCC decides whether to reopen the application.
          </InfoCard>
          <InfoCard icon={Gavel} title="Judicial review">
            If there are grounds to challenge a refusal in Federal Court, get legal advice promptly. The usual filing deadline is 15 days for
            a matter arising in Canada or 60 days for one arising outside Canada, measured from when you were notified or became aware of the
            decision.
          </InfoCard>
        </div>
        <p className="not-prose mt-8">
          <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline">
            <Lightbulb aria-hidden="true" className="size-5" />
            Talk to us about your refusal
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
      </Section>

      {/* 6. Sources */}
      <section aria-labelledby="sources" className="border-t border-line bg-mist py-12">
        <Container className="max-w-5xl">
          <details className="group rounded-2xl border border-line bg-white p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
              <FileCheck2 aria-hidden="true" className="size-6 text-primary-600" />
              <h2 id="sources" className="text-xl font-bold text-ink sm:text-2xl">
                Sources
              </h2>
              <span className="ml-auto text-sm font-semibold text-primary-700 group-open:hidden">Show all {sources.length}</span>
              <span className="ml-auto hidden text-sm font-semibold text-primary-700 group-open:inline">Hide</span>
            </summary>
            <ul className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              {sources.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="py-1 font-medium text-primary-700 underline underline-offset-2">
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </Container>
      </section>

      <GuideContentsButton
        watchId="introduction"
        items={[
          ["introduction", "Introduction"],
          ["university", "Choosing a Canadian University"],
          ["before-applying", "What You Should Know Before Applying"],
          ["program", "Choose a Program With Your Future in Mind"],
          ["working", "Working While Studying"],
          ["study-permit", "Study Permit Application"],
          ["admission-faq-title", "Frequently Asked Questions"],
          ["refusal", "Study Permit Refusals"],
        ]}
      />
      <LeadFormSection />
    </>
  );
}
