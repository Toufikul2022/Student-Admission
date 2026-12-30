import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  HelpCircle,
  Landmark,
  Quote,
  School,
  ScrollText,
  Wallet,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

/**
 * Home page content below the photo header and image slider
 * (from "CanEdu Pathway – Final Homepage Content").
 */

const AM = "https://amcaim.ca";
const COLORS = ["#B8387F", "#8DB63C", "#3B7DDD", "#F5A02E", "#1AA08C", "#1A9DB8", "#F28C3C"];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Checklist({ items, icon: Icon = CheckCircle2 }: { items: ReactNode[]; icon?: LucideIcon }) {
  return (
    <ul className="space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 1. Journey: from international student to permanent resident ---------- */

const journey: { title: string; body: ReactNode[] }[] = [
  {
    title: "Assess Your Profile",
    body: [
      "Begin by evaluating your academic qualifications, previous work experience, English or French language proficiency, career interests and financial circumstances. Determine whether a certificate, diploma, bachelor’s degree, master’s degree or doctoral degree is appropriate for your educational background and professional objectives.",
      "You should also consider the total cost of studying in Canada, including tuition fees, living expenses, accommodation, transportation and other personal expenses. Your proposed education should have a clear academic purpose and support your long-term career goals.",
    ],
  },
  {
    title: "Select Your Province, Institution and Program",
    body: [
      "Choosing where and what to study requires careful consideration of provincial employment opportunities, labour market needs, educational costs and potential pathways to permanent residence.",
      <>
        International students should select a <strong>Designated Learning Institution (DLI)</strong>, which is a school approved by a provincial
        or territorial government to host international students. However, graduating from a DLI does not automatically make you eligible for a
        post-graduation work permit.
      </>,
      "Before accepting an admission offer, confirm your program’s duration, tuition fees, admission requirements, professional licensing requirements and post-graduation work permit eligibility.",
    ],
  },
  {
    title: "Apply for Admission",
    body: [
      "Once you have selected your university or college, prepare the documents required for admission. These may include academic transcripts, educational certificates, proof of English or French language proficiency, a statement of purpose, letters of recommendation and evidence of relevant work experience.",
      <>
        Upon successful admission, your educational institution will issue a <strong>Letter of Acceptance (LOA)</strong>, an official document
        confirming your acceptance into a study program. Most international students require a valid letter of acceptance from a designated
        learning institution to apply for a Canadian study permit.
      </>,
    ],
  },
  {
    title: "Prepare Your Study Permit Application",
    body: [
      <>
        A <strong>study permit</strong> is a document issued by Immigration, Refugees and Citizenship Canada (IRCC) that generally authorizes
        foreign nationals to study at designated learning institutions in Canada.
      </>,
      <>
        Applicants must demonstrate sufficient financial resources to cover their tuition fees, living expenses and transportation costs without
        relying on employment in Canada. Depending on their circumstances, applicants may also require a medical examination, police certificate,
        biometrics and a <strong>Provincial Attestation Letter (PAL)</strong> or <strong>Territorial Attestation Letter (TAL)</strong>, which
        confirms that there is space for the applicant within the respective province or territory’s study permit allocation.
      </>,
      <>
        A carefully prepared <strong>Statement of Purpose (SOP)</strong> should explain the reasons for choosing Canada, the educational
        institution and the proposed study program, together with the applicant’s academic objectives, financial circumstances and future career
        plans.
      </>,
      "Applicants must also satisfy the immigration officer that they will leave Canada at the end of their authorized stay if they do not obtain further legal authorization to remain.",
    ],
  },
  {
    title: "Complete Your Studies in Canada",
    body: [
      "As an international student, you must comply with the conditions of your study permit, remain enrolled at your designated learning institution and actively pursue your studies.",
      "Eligible international students may work off campus for up to 24 hours per week during regular academic sessions and unlimited hours during scheduled academic breaks, provided they continue to meet the applicable requirements.",
      "Throughout your studies, focus on academic performance, professional development, practical training and acquiring skills relevant to the Canadian labour market. Maintaining your immigration status and complying with study permit conditions are particularly important for future work permit and permanent residence applications.",
    ],
  },
  {
    title: "Apply for a Post-Graduation Work Permit (PGWP)",
    body: [
      <>
        The <strong>Post-Graduation Work Permit (PGWP)</strong> allows eligible graduates of Canadian designated learning institutions to gain
        Canadian work experience after completing their studies.
      </>,
      "A PGWP may be issued for up to three years, depending on the level and duration of the completed study program, passport validity and applicable eligibility requirements.",
      "Graduates must generally maintain full-time student status throughout their program, meet applicable language and field-of-study requirements, and apply within 180 days of receiving confirmation that they have completed their studies.",
      "The PGWP provides an opportunity to develop professional skills, gain qualifying Canadian work experience and potentially meet the requirements of future immigration programs.",
    ],
  },
  {
    title: "Explore Your Permanent Residence Opportunities",
    body: [
      <>
        <strong>Permanent residence (PR)</strong> is an immigration status that allows individuals who are not Canadian citizens to live, work and
        study in Canada on a permanent basis, subject to applicable legal requirements.
      </>,
      "International graduates may qualify for various federal and provincial immigration programs based on their education, language proficiency, work experience, employment circumstances and other eligibility requirements.",
      <>
        Through the <strong>Provincial Nominee Program (PNP)</strong>, participating provinces and territories can nominate individuals whose
        education, skills and work experience can contribute to their economies and who intend to settle in the respective province or territory.
      </>,
      "Choosing a suitable study program, developing relevant professional skills and gaining qualifying Canadian work experience may support your future immigration opportunities. However, completing your studies or obtaining a PGWP does not automatically qualify you for permanent residence.",
    ],
  },
];

/* ---------- 2. Qualifications ---------- */

const qualifications: { icon: LucideIcon; title: string; length?: string; body: string }[] = [
  {
    icon: GraduationCap,
    title: "Bachelor’s Degree",
    length: "3–4 years",
    body: "An undergraduate qualification generally pursued after completing secondary school. These programs provide specialized academic knowledge and professional skills, preparing students for employment or further postgraduate education.",
  },
  {
    icon: BookOpen,
    title: "Master’s Degree",
    length: "1–2 years",
    body: "A postgraduate qualification generally requiring a bachelor’s degree. Canadian universities offer course-based, research-based and professional master’s programs. Graduates of eligible master’s degree programs lasting at least eight months, or 900 hours in Quebec, may qualify for a three-year PGWP, even if their program is shorter than two years.",
  },
  {
    icon: Award,
    title: "Doctoral Degree – PhD",
    length: "3–5 years",
    body: "An advanced academic qualification focused on specialized research and the development of original knowledge. Doctoral programs prepare graduates for careers in academia, research and specialized professions. Canadian universities may also offer scholarships, research funding and teaching assistantships.",
  },
  {
    icon: School,
    title: "College Diploma",
    length: "2–3 years",
    body: "Career-oriented programs designed to develop practical, technical and professional skills. Canadian colleges work closely with businesses and industries to develop programs that address workforce needs. Students may also participate in co-operative education, internships and work placements.",
  },
  {
    icon: Wrench,
    title: "College Certificate",
    length: "1–2 years",
    body: "Specialized programs designed to provide practical knowledge and occupational skills in a particular field. Students should carefully consider program duration, employment opportunities and applicable PGWP requirements before enrolling.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Postgraduate Certificate or Diploma",
    body: "Programs generally designed for individuals who have already completed a post-secondary qualification and wish to develop additional professional or technical expertise. These qualifications are not equivalent to a master’s degree for PGWP purposes.",
  },
];

/* ---------- 4. SOP questions and legal support ---------- */

const sopQuestions = [
  "Why have you chosen Canada as your study destination?",
  "What is your overall educational goal?",
  "Why have you selected this particular university or college and study program?",
  "How does the proposed program relate to your previous education and professional experience?",
  "What research have you conducted into comparable educational opportunities in your home country or country of residence?",
  "How will the proposed qualification improve your future employment opportunities?",
  "How will you finance your education and living expenses in Canada?",
  "What personal, professional, economic and family circumstances support your application?",
  "Are there any academic gaps, career changes, previous visa refusals or immigration circumstances that require further explanation?",
];

const legalHelp = [
  "Comprehensive and personalized Statement of Purpose preparation.",
  "Legal assessment of study permit eligibility.",
  "Review of financial and supporting documentation.",
  "Explanation of academic gaps and career changes.",
  "Assessment of previous study permit refusals.",
  "Preparation of supporting legal submissions.",
  "Study permit extensions and other complex immigration matters.",
];

/* ---------- FAQ (rendered by the shared Faq component on the page) ---------- */

export const homeGuideFaqs = [
  {
    q: "Which province is best for international students who want PR?",
    a: "There is no single best province. Consider the province’s employment opportunities, cost of living, educational options and immigration priorities alongside your qualifications and genuine settlement plans.",
  },
  {
    q: "Which study program has the greatest chance of permanent residence?",
    a: "No program guarantees PR. Fields connected to long-term labour demand, such as health care, skilled trades and education, may support career opportunities. Check program-specific PGWP eligibility and the requirements of potential immigration programs.",
  },
  {
    q: "Does admission to a Canadian university guarantee my study permit?",
    a: "No. Admission and immigration approval are separate. IRCC independently assesses eligibility, documentation, finances, admissibility and temporary residence requirements.",
  },
  {
    q: "Can I apply for a PGWP after completing any Canadian program?",
    a: "No. Your specific institution, campus, study program, program length, attendance, language proficiency and applicable field-of-study requirements must meet IRCC’s criteria.",
  },
  {
    q: "Should I choose a college diploma or a university degree?",
    a: "Consider your prior education, career objectives, professional requirements, budget and program-specific eligibility. Bachelor’s, master’s and doctoral degrees are exempt from the PGWP field-of-study requirement, while many non-degree programs are subject to it.",
  },
  {
    q: "Can I work while studying in Canada?",
    a: "Eligible international students can generally work off campus up to 24 hours per week during regular terms and unlimited hours during scheduled breaks, subject to their study permit conditions and other applicable eligibility requirements.",
  },
  {
    q: "Can I study in Canada if my long-term goal is permanent residence?",
    a: "Yes. Canadian law recognizes dual intent. You must still demonstrate that you genuinely intend to study, meet all temporary residence requirements and leave Canada if you are no longer authorized to stay.",
  },
  {
    q: "Can CanEdu help me if my study permit was refused?",
    a: "Yes. Through A&M, students can seek legal advice concerning refusal reasons and available options. A reapplication or other legal remedy must be assessed on the individual facts and applicable deadlines.",
  },
  {
    q: "Are scholarships available for international students?",
    a: "Yes. Institutions and other organizations offer funding and scholarships with varying eligibility criteria, application deadlines and award amounts. CanEdu can help you identify relevant opportunities during admission planning.",
  },
  {
    q: "Is it necessary to hire an immigration representative?",
    a: "No. You can apply directly to IRCC. If you choose paid immigration advice or representation, the representative must be authorized. CanEdu connects students with A&M for professional legal services.",
  },
];

/* ---------- sections ---------- */

export function HomeIntro() {
  return (
    <section aria-label="About CanEdu Pathway" className="py-12 sm:py-20">
      <Container className="max-w-4xl">
        <div className="prose-guide">
          <p className="text-lg leading-relaxed sm:text-xl">
            Studying in Canada is an important investment in your future. Before deciding where and what to study, understand how your educational
            choices may affect your career, work authorization after graduation and future permanent residency options. A popular program and a
            well-known university is a good start for every international student.
          </p>
          <p>
            CanEdu brings together educational information, immigration requirements and Canadian labour market data to help you compare your
            options. Our approach begins with your qualifications, academic interests, financial circumstances and permanent residency plans, rather
            than simply recommending a school.
          </p>
        </div>
      </Container>
    </section>
  );
}

export function HomeJourney() {
  return (
    <section aria-labelledby="journey" className="bg-mist py-12 sm:py-20">
      <Container className="max-w-5xl">
        <SectionHeading id="journey" title="From International Student to Permanent Resident" underline />
        <p className="max-w-4xl text-[1.0625rem] leading-relaxed text-ink">
          Studying in Canada involves several important decisions, from choosing a province and study program to obtaining a study permit,
          completing your education and exploring future immigration opportunities. Understanding each stage before beginning your application can
          help you make informed decisions and develop a well-structured education and immigration plan.
        </p>
        <ol className="relative mt-10">
          {journey.map((step, i) => {
            const n = String(i + 1).padStart(2, "0");
            const last = i === journey.length - 1;
            return (
              <li key={step.title} className="relative flex gap-4 pb-4 sm:gap-6 sm:pb-8">
                {/* timeline marker and connecting line (tablet and up; phones show the number in the card) */}
                <div className="relative hidden flex-col items-center sm:flex">
                  <span className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-600 font-display text-base font-bold text-white ring-4 ring-mist sm:size-12 sm:text-lg">
                    {n}
                  </span>
                  {!last && <span aria-hidden="true" className="w-0.5 flex-1 bg-primary-600/25" />}
                </div>
                <div className="min-w-0 flex-1 rounded-2xl border border-line bg-white p-4 sm:p-7">
                  <h3 className="flex items-start gap-3 text-xl leading-snug font-bold text-ink sm:text-2xl">
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-600 font-display text-sm font-bold text-white sm:hidden"
                    >
                      {n}
                    </span>
                    <span className="mt-1 sm:mt-0">
                      <span className="sr-only">Step {n}: </span>
                      {step.title}
                    </span>
                  </h3>
                  <div className="prose-guide mt-3 text-[0.98rem] sm:text-[1.0625rem]">
                    {step.body.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

export function HomeInstitutions() {
  return (
    <section aria-labelledby="find-institution" className="py-12 sm:py-20">
      <Container className="max-w-6xl">
        <SectionHeading id="find-institution" title="Find the Right University or College" underline />
        <div className="prose-guide max-w-4xl">
          <p>
            Canada offers a wide range of post-secondary education opportunities through universities, colleges, polytechnics, institutes of
            technology and vocational schools. Universities primarily offer academic and research-based education, while colleges and polytechnics
            emphasize practical learning, technical training and the development of skills that employers need.
          </p>
          <p>International students can choose from the following academic qualifications:</p>
        </div>
        <ul className="mt-6 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {qualifications.map((q, i) => (
            <li key={q.title} className="flex flex-col rounded-2xl border border-line border-t-4 bg-white p-4 sm:p-6" style={{ borderTopColor: COLORS[i] }}>
              <div className="flex items-center gap-3">
                <q.icon aria-hidden="true" className="size-7 shrink-0 text-primary-600" strokeWidth={1.75} />
                <h3 className="text-lg leading-snug font-bold text-ink">{q.title}</h3>
              </div>
              {q.length && (
                <p className="mt-2.5 sm:mt-3">
                  <span className="inline-flex rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">{q.length}</span>
                </p>
              )}
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/80 sm:mt-3 sm:text-base">{q.body}</p>
            </li>
          ))}
        </ul>
        <div className="prose-guide mt-8 max-w-4xl">
          <p>
            According to IRCC, graduates of bachelor’s, master’s and doctoral degree programs are exempt from the PGWP field-of-study requirement.
            Graduates of other university, college, polytechnic and non-university programs may be required to complete an eligible field of study
            linked to occupations experiencing long-term labour shortages in Canada.
          </p>
          <p>
            Before selecting a university or college, international students should consider academic admission requirements, tuition fees,
            scholarship opportunities, program duration, practical training, professional licensing requirements, PGWP eligibility and employment
            prospects after graduation.
          </p>
        </div>
        <p className="mt-6 flex max-w-4xl gap-3 rounded-xl border-l-4 border-primary-600 bg-white p-4 text-[0.95rem] leading-relaxed text-ink shadow-card sm:text-base">
          <Landmark aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
          <span>
            Choosing the right educational institution should not be based solely on its reputation or ranking, but also on the relevance of its
            programs to your academic background, career objectives and future immigration opportunities in Canada.
          </span>
        </p>
      </Container>
    </section>
  );
}

export function HomeStudyPermit() {
  const blocks: { icon: LucideIcon; title: string; body: string }[] = [
    {
      icon: FileCheck2,
      title: "Required Documents",
      body: "Applicants generally require a valid passport or travel document, Letter of Acceptance (LOA), proof of financial support, Provincial Attestation Letter (PAL) or Territorial Attestation Letter (TAL), where applicable, and supporting documents relevant to their individual circumstances. Additional requirements may include biometrics, a medical examination and a police certificate.",
    },
    {
      icon: Wallet,
      title: "Proof of Financial Support",
      body: "International students must demonstrate that they have sufficient funds to support their education and stay in Canada without relying on employment in Canada. IRCC requires applicants to demonstrate sufficient financial resources for the first year of their studies and, for programs lasting longer than one year, explain how they intend to finance the full duration of their education. Financial evidence may include bank statements, education loans, Guaranteed Investment Certificates (GICs), scholarship letters, tuition payment receipts and evidence of financial sponsorship.",
    },
    {
      icon: ScrollText,
      title: "Provincial Attestation Letter (PAL) or Territorial Attestation Letter (TAL)",
      body: "This document confirms that there is space for an international student within the province or territory where they intend to study. It is provided through the designated learning institution the student plans to attend and is generally required when applying for a study permit. Effective January 1, 2026, students applying to degree-granting master’s or doctoral programs at public designated learning institutions are exempt from this requirement. Students intending to study in Quebec generally require a Quebec Acceptance Certificate (CAQ), unless exempt.",
    },
  ];
  return (
    <section aria-labelledby="study-permit" className="bg-mist py-12 sm:py-20">
      <Container className="max-w-5xl">
        <SectionHeading id="study-permit" title="Prepare a Strong Study Permit Application" underline />
        <div className="prose-guide">
          <p>
            According to Immigration, Refugees and Citizenship Canada (IRCC), a study permit is a document that “allows foreign nationals to study
            at designated learning institutions (DLIs) in Canada.” Most foreign nationals require a study permit to pursue their education in Canada.
            Obtaining admission to a Canadian university or college does not automatically guarantee study permit approval.
          </p>
        </div>
        <div className="mt-6 rounded-2xl border border-primary-600/20 bg-white p-4 text-ink sm:p-7">
          <p className="font-bold">To qualify for a Canadian study permit, applicants must meet the following eligibility requirements:</p>
          <div className="mt-4 text-[0.95rem] leading-relaxed sm:text-base">
            <Checklist
              items={[
                "Be enrolled at a designated learning institution (DLI).",
                "Demonstrate sufficient financial resources to cover tuition fees, living expenses and transportation costs for themselves and their accompanying family members.",
                "Meet applicable criminal and security admissibility requirements.",
                "Meet applicable health requirements and undergo a medical examination where required.",
                "Satisfy an immigration officer that they will leave Canada when their authorized period of stay ends.",
              ]}
            />
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {blocks.map((b) => (
            <div key={b.title} className="rounded-2xl border border-line bg-white p-4 sm:p-6">
              <b.icon aria-hidden="true" className="size-7 text-primary-600" strokeWidth={1.75} />
              <h3 className="mt-3 text-lg leading-snug font-bold text-ink">{b.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/80 sm:text-base">{b.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomeSop() {
  return (
    <section aria-labelledby="sop" className="py-12 sm:py-20">
      <Container className="max-w-5xl">
        <SectionHeading id="sop" title="Your Statement of Purpose Matters" underline />
        <div className="prose-guide">
          <p>
            A Statement of Purpose (SOP), also referred to as a study plan or letter of explanation, is an important component of a Canadian study
            permit application. It provides applicants with an opportunity to explain their educational objectives, reasons for choosing Canada,
            academic and professional background, financial circumstances and future career plans.
          </p>
          <p>IRCC specifically instructs applicants:</p>
        </div>
        <blockquote className="mt-5 flex gap-3 rounded-2xl bg-mist p-4 text-[1.05rem] leading-relaxed font-medium text-ink sm:p-6 sm:text-xl">
          <Quote aria-hidden="true" className="size-6 shrink-0 text-primary-600 sm:size-7" />
          <p>You must explain why you want to study in Canada, and that you understand your responsibilities as an international student in Canada.</p>
        </blockquote>
        <div className="prose-guide mt-6">
          <p>
            Depending on the applicable visa office instructions and individual circumstances, a comprehensive study plan should address the
            following questions:
          </p>
        </div>
        {/* Phones: one list with dividers; tablets and up: two columns of cards */}
        <ol className="mt-5 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white md:grid md:grid-cols-2 md:gap-3 md:divide-y-0 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent">
          {sopQuestions.map((q, i) => (
            <li key={q} className="flex gap-3 px-4 py-3.5 text-[0.95rem] leading-relaxed text-ink sm:text-base md:rounded-xl md:border md:border-line md:bg-white md:p-4">
              <HelpCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
              <span>
                <span className="sr-only">{i + 1}. </span>
                {q}
              </span>
            </li>
          ))}
        </ol>
        <div className="prose-guide mt-6">
          <p>
            A well-prepared Statement of Purpose should present a clear academic rationale, demonstrate genuine educational intentions and be
            supported by relevant documentary evidence. Every applicant has a different educational background, financial situation, professional
            history and immigration record. Therefore, an SOP should be individually prepared rather than based on a standardized template.
          </p>
        </div>

        {/* Legal support */}
        <div className="mt-10 rounded-2xl bg-primary-700 p-6 text-white sm:rounded-3xl sm:p-10">
          <div className="space-y-4 text-base leading-relaxed text-white/90 sm:text-lg [&_a]:font-semibold [&_a]:text-white [&_a]:underline">
            <p>
              At CanEdu Pathway, students receive professional immigration legal support from our legal advisor, Dr. Muhammad Abrar (Barrister &amp;
              Solicitor), a Canadian immigration lawyer and founding principal of <Ext href={`${AM}/`}>A&amp;M Canadian Immigration Law Corporation</Ext>.
            </p>
            <p>
              Dr. Abrar holds a PhD in Law from the University of Glasgow. His extensive academic research background, legal expertise and experience
              in Canadian immigration law contribute to his understanding of complex educational pathways, academic progression, career transitions
              and the legal requirements governing study permit applications.
            </p>
            <p>
              His approach to SOP preparation combines academic research, legal analysis and individualized assessment of each applicant’s
              circumstances. Particular attention is given to the purpose of studies, choice of institution, career progression, financial capacity,
              immigration history and temporary residence requirements.
            </p>
          </div>
          <div className="mt-6 rounded-2xl bg-white p-4 text-ink sm:p-6">
            <p className="font-bold">Through A&amp;M Canadian Immigration Law Corporation, students can receive assistance with:</p>
            <div className="mt-4 text-[0.95rem] leading-relaxed sm:text-base">
              <Checklist items={legalHelp} />
            </div>
          </div>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-white/90 sm:text-lg [&_a]:font-semibold [&_a]:text-white [&_a]:underline">
            <p>
              Our legal team’s experience includes successful study permit applications involving previous refusals, academic interruptions, career
              changes, professional studies and restoration of status.
            </p>
            <p>
              Read <Ext href={`${AM}/successful-study-permit-cases/`}>Our Successful Study Permit Cases</Ext> for selected examples of how our legal
              team has presented applicants’ educational objectives, personal circumstances and supporting evidence to IRCC. Each application is
              assessed individually, and previous approvals do not guarantee future results.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomeClosing() {
  return (
    <section aria-label="Plan your Canadian study journey" className="py-12 sm:py-16">
      <Container className="max-w-4xl text-center">
        <div className="space-y-4 text-lg leading-relaxed text-ink sm:text-xl">
          <p>
            Your choice of province, institution and program should support both your education and your future career. With clear information and
            personalized guidance, you can make informed decisions at every stage of your Canadian study journey.
          </p>
          <p>
            Whether you are exploring your study options, preparing an admission application, applying for a study permit or planning your next steps
            after graduation, CanEdu Pathway is here to help.
          </p>
        </div>
        <Button href="/contact" size="lg" className="mt-8 w-full sm:w-auto">
          Speak to an Advisor
        </Button>
      </Container>
    </section>
  );
}
