import { BookOpenCheck, Briefcase, Building2, CalendarClock, FileCheck2, Gavel, RefreshCcw, School, Send } from "lucide-react";
import { PhotoHero } from "@/components/ui/PhotoHero";
import { Container } from "@/components/ui/Container";
import { LeadFormSection } from "@/components/forms/LeadFormSection";
import { BlackPanel, BODY, Ext, GuideFaq, H2, H3, LINKS, Note, ReadMore, SECTION, SplitHead, Steps, Topics } from "@/components/guide/kit";
import { Button } from "@/components/ui/Button";
import { PhoneShowMore } from "@/components/ui/PhoneShowMore";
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

const IRCC = "https://www.canada.ca/en/immigration-refugees-citizenship/services";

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
      <section aria-labelledby="introduction" className={SECTION}>
        <Container>
          <h2 id="introduction" className="text-xl font-bold text-primary-700 sm:text-2xl">
            Introduction
          </h2>
          <p className="mt-2 max-w-6xl font-display text-[1.9rem] leading-[1.1] font-bold tracking-[-0.015em] text-balance text-black sm:mt-4 sm:text-6xl sm:leading-[1.04]">
            Planning your education in Canada requires careful consideration of the province, university and study program you choose.
          </p>
          <p className="mt-5 max-w-[68ch] text-[1.0625rem] leading-relaxed text-pretty text-ink sm:mt-8 sm:text-xl sm:leading-relaxed">
            Each of these decisions can have influence on your career, post-graduation work permit and eligibility for permanent residence pathways. This guide helps you align your educational goals with your permanent residency plan and make each decision with confidence.
          </p>
        </Container>
      </section>

      {/* 1. University choice: the table beside the advice it supports */}
      <section aria-labelledby="university" className={`bg-mist ${SECTION}`}>
        <Container>
          <h2 id="university" className={`${H2} text-black`}>
            Choosing a Canadian University
          </h2>
          <div className="mt-6 grid gap-8 sm:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div className="[&_figure]:my-0">
              <PhoneShowMore rows={8} label="Show all 15 universities">
          <UniversitiesTable note="International enrolments by university in 2026" />
        </PhoneShowMore>
            </div>
            <div>
              <p className={`leading-relaxed text-black sm:text-xl sm:leading-relaxed ${LINKS}`}>
                An offer from a reputable Canadian university gives you a strong starting point for your study permit application. IRCC
                verifies your <Ext href={`${IRCC}/study-canada/study-permit/get-documents.html`}>letter of acceptance</Ext> with the university
                and assesses how your chosen program fits your academic background, work experience, and career goals. A well-chosen program
                gives you clear reasons to explain why you want to study in Canada.
              </p>
              <h3 id="before-applying" className={`${H3} mt-8 text-black sm:mt-12`}>
                What You Should Know Before Applying to Canadian Universities
              </h3>
              <Topics
                id="know"
                className="mt-4 sm:mt-6"
                items={[
                  { icon: School, title: "Designated Learning Institution", body: <>A DLI is a school that a province or territory has approved to enrol international students. All primary and secondary schools are DLIs. For a college or university, your school must appear on IRCC&apos;s{" "} <Ext href={`${IRCC}/study-canada/study-permit/prepare/designated-learning-institutions-list.html`}>DLI list</Ext>. An offer from any other school cannot support a study permit.</> },
                  { icon: FileCheck2, title: "Provincial Attestation PAL/TAL", body: <>A PAL/TAL letter is from the province or territory where you plan to study that confirms there&apos;s space for you. It is provided by your designated learning institution (DLI) and is generally required when applying for a study permit. Most applicants need one. Master&apos;s and doctoral students at public DLIs are exempt.</> },
                ]}
              />
            </div>
          </div>
          <div className="mt-6 border-t-2 border-black pt-6 sm:mt-14 sm:pt-10">
            <ReadMore id="more-university" label="Experience and graduate incomes" className="grid gap-4 lg:grid-cols-2 lg:gap-16">
            <p className={BODY}>
              A top Canadian university is worth considering for the quality of its programs, access to research, and connections with
              employers. Co-op placements, internships, and research projects give you opportunities to apply what you learn, build practical
              skills, and develop professional references before you graduate. Graduates who took part in work placements were more likely to
              report that their jobs were related to their studies.
            </p>
            <p className={`${BODY} [&_strong]:text-black`}>
              Statistics Canada also found that international graduates working full-time three years after graduation earned median annual
              incomes of <strong>$52,000</strong> with a bachelor&apos;s degree and <strong>$70,000</strong> with a master&apos;s degree in
              2023.
            </p>
          </ReadMore>
          </div>
          <div className="mt-8 grid gap-3 rounded-2xl bg-primary-700 p-5 text-white sm:mt-14 sm:rounded-[2rem] sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
            <p className="font-display text-xl leading-snug font-semibold text-pretty sm:text-[1.75rem]">
              At CanEdu, we&apos;ll help you choose a reputable university with a program that fits your goals and prepare a clear, well-documented study permit application.
            </p>
            <p className="leading-relaxed text-white/90 sm:text-[1.0625rem]">
              We&apos;ll help you build a study plan that explains why you chose that university, how the program builds on your previous education or work experience, and how it supports your career goals. We&apos;ll also review your supporting documents alongside your study plan so they present a consistent, well-supported case for approval.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Program and future */}
      <section aria-labelledby="program" className={SECTION}>
        <Container>
          <h2 id="program" className={`${H2} text-black`}>
            Choose a Program With Your Future in Mind
          </h2>
          <div className="mt-6 grid gap-8 sm:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:order-2 [&_figure]:my-0">
              <FieldsTable note="International graduates by field of study in 2026" />
            </div>
            <div>
              <p className="leading-relaxed text-black sm:text-xl sm:leading-relaxed">
                Eligible fields of study for post-graduation work permits (PGWP) are linked to certain jobs in long-term shortage in Canada and may
                change based on Canadian labour market needs. International students should therefore consider labour market demand and PGWP
                eligibility when selecting a study program.
              </p>
              <h3 className={`${H3} mt-8 text-black sm:mt-12`}>Post-Graduation Work Permit (PGWP)</h3>
              <p className={`${BODY} ${LINKS} mt-3 sm:mt-5`}>
                If you want to work in Canada after graduation, start planning before you enrol. A{" "}
                <Ext href={`${IRCC}/study-canada/work/after-graduation/eligibility.html`}>post-graduation work permit (PGWP)</Ext> gives eligible
                graduates the opportunity to gain Canadian work experience. When that experience meets the requirements of a permanent residence
                (PR) pathway, it counts toward your eligibility. It is important to check the exact program you&apos;re considering, since schools
                approved to accept international students also offer programs that are ineligible for a PGWP.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-3 border-t-2 border-black pt-6 sm:mt-14 sm:pt-10 lg:grid-cols-2 lg:gap-16">
            <h3 className={`${H3} text-black`}>Connect Your Career Plans to Permanent Residence</h3>
            <p className={BODY}>
              Canada uses its immigration programs to respond to labour shortages. Through targeted PR pathways, Canada prioritizes eligible
              candidates with qualifying work experience in specific occupations, including roles in health care, skilled trades, education and
              science and technology. Each pathway has its own requirements, so it&apos;s worth knowing which jobs your program prepares you for
              and what it takes to enter those careers.
            </p>
          </div>
          <div className="mt-8 grid gap-3 rounded-2xl bg-primary-700 p-5 text-white sm:mt-14 sm:rounded-[2rem] sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
            <p className="font-display text-xl leading-snug font-semibold text-pretty sm:text-[1.75rem]">
              At CanEdu, we&apos;ll take the time to understand your background and use our experience with applications to guide you.
            </p>
            <p className="leading-relaxed text-white/90 sm:text-[1.0625rem]">
              We&apos;ll help you find the fields of study and provinces that best suit your goals, check the PGWP eligibility of the programs you&apos;re considering and provide career advising you&apos;ll need for the PR pathway you want to pursue. You&apos;ll know what to look for before choosing a program and which requirements to complete as you approach graduation.
            </p>
          </div>
        </Container>
      </section>

      {/* Working while studying */}
      <section aria-labelledby="working" className={`bg-mist ${SECTION}`}>
        <Container>
          <h2 id="working" className={`${H2} text-black`}>
            Working While Studying
          </h2>
          <Topics
            id="work"
            className="mt-6 border-t-2 border-black sm:mt-12 lg:grid lg:grid-cols-2 lg:gap-x-16 [&>li:first-child]:border-t-0 lg:[&>li:nth-child(2)]:border-t-0"
            items={[
              { icon: Building2, title: "On campus", body: <>Eligible students can <Ext href={`${IRCC}/study-canada/work/work-on-campus.html`}>work on campus</Ext> without a separate work permit or an IRCC hourly cap.</> },
              { icon: Briefcase, title: "Off campus", body: <>Eligible students can work up to 24 hours per week during regular academic terms and unlimited hours during school-scheduled breaks if they meet IRCC&apos;s conditions.</> },
              { icon: BookOpenCheck, title: "Co-op and internships", body: <>Since April 1, 2026, eligible post-secondary students can complete required, school-approved placements without a separate co-op work permit. Secondary students still need a co-op work permit for these placements.</> },
              { icon: CalendarClock, title: "Studying part time", body: <>A reduced course load can affect your ability to work and your PGWP eligibility. An exception may apply in your final semester if you studied full time in earlier semesters and meet the other requirements.</> },
            ]}
          />
          <div className="mt-4 sm:mt-8">
            <Note>
              <strong>Note:</strong> Before accepting an offer, confirm your school is a{" "}
              <Ext href={`${IRCC}/study-canada/study-permit/prepare/designated-learning-institutions-list.html`}>designated learning institution (DLI)</Ext>.
            </Note>
          </div>
        </Container>
      </section>

      {/* 3. Study permit */}
      <section aria-labelledby="study-permit" className={SECTION}>
        <Container>
          <SplitHead id="study-permit" title="Study Permit Application">
            <p>
              A <Ext href={`${IRCC}/study-canada/study-permit.html`}>study permit</Ext> is the document Immigration, Refugees and Citizenship
              Canada (IRCC) issues to authorize you to study in Canada. Most students apply before travelling. If your entire course lasts six
              months or less and you can complete it within your authorized stay, you may qualify for an exemption.
            </p>
          </SplitHead>
          <div className="mt-6 sm:mt-10">
        <ViewTabs
          label="Study permit holders by citizenship: choose graph or table"
          views={[
            { name: "Graph", content: <StudyPermitSharesChart caption="Study permit holders by citizenship in 2026" /> },
            { name: "Table", content: <CitizenshipTable note="Study permit holders by citizenship in 2026" /> },
          ]}
        />
          </div>
          <div className="mt-4 grid gap-6 border-t-2 border-black pt-6 sm:mt-10 sm:pt-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className={`${H3} text-black`}>Study Permit Assessment</h3>
              <p className="mt-3 leading-relaxed text-pretty text-black sm:mt-6 sm:text-xl sm:leading-relaxed">
                A country&apos;s study permit results provide context, but they cannot tell you how IRCC will decide your application. IRCC will
                assess your application on its own merits. An unclear purpose of study, insufficient proof of funds, or concerns about whether
                you&apos;ll leave Canada when your authorized stay ends are grounds for refusal. Missing or inconsistent documents make those
                concerns harder to resolve.
              </p>
            </div>
            <ReadMore id="more-sop" label="Your Statement of Purpose" className={`space-y-4 ${BODY} ${LINKS}`}>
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
            </ReadMore>
          </div>
        </Container>
      </section>

      <BlackPanel labelledBy="requirements">
        <h2 id="requirements" className={H2}>
          Application Requirements
        </h2>
        <Steps id="requirement" steps={steps} dark />
        <div className="mt-6 sm:mt-12">
            <ReadMore id="more-after" label="After you apply" dark className="grid gap-4 leading-relaxed text-white/90 sm:text-[1.0625rem] lg:grid-cols-2 lg:gap-16 [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4">
          <p>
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
        </ReadMore>
          </div>
      </BlackPanel>

      {/* 4. FAQ */}
      <GuideFaq faqs={faqs} id="admission-faq" />

      {/* 5. Refusal */}
      <section aria-labelledby="refusal" className={SECTION}>
        <Container>
          <SplitHead id="refusal" title="Study Permit Refusals">
            <p>
              Read the refusal letter and any{" "}
              <Ext href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/officer-decision-notes.html">
                officer decision notes
              </Ext>{" "}
              that IRCC provides. The reasons will help you decide whether to submit a new application with evidence that addresses the
              concerns or seek legal advice about the decision.
            </p>
          </SplitHead>
          <Topics
            id="option"
            className="mt-6 border-t-2 border-black sm:mt-12 lg:grid lg:grid-cols-3 lg:gap-x-12 [&>li:first-child]:border-t-0 lg:[&>li]:border-t-0"
            items={[
              { icon: Send, title: "Reapplying", body: <>If you have new or clearer information, address the specific reasons for refusal in your new application.</> },
              { icon: RefreshCcw, title: "Reconsideration", body: <>If you believe there was a clear error, you can ask IRCC to reconsider. IRCC decides whether to reopen the application.</> },
              { icon: Gavel, title: "Judicial review", body: <>If there are grounds to challenge a refusal in Federal Court, get legal advice promptly. The usual filing deadline is 15 days for a matter arising in Canada or 60 days for one arising outside Canada, measured from when you were notified or became aware of the decision.</> },
            ]}
          />
          <Button href="/contact" size="lg" className="mt-4 w-full sm:w-auto">
            Talk to us about your refusal
          </Button>
        </Container>
      </section>

      {/* 6. Sources */}
      <section aria-labelledby="sources" className="pb-10 sm:pb-20">
        <Container>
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
          ["requirements", "Application Requirements"],
          ["admission-faq-title", "Frequently Asked Questions"],
          ["refusal", "Study Permit Refusals"],
        ]}
      />
      <LeadFormSection card />
    </>
  );
}
