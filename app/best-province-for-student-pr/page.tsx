import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUp,
  BriefcaseBusiness,
  Calculator,
  Cpu,
  Factory,
  FileCheck2,
  GraduationCap,
  HardHat,
  HeartPulse,
  Info,
  Lightbulb,
  ListChecks,
  Pickaxe,
  Sprout,
  Target,
  TrendingUp,
  Wrench,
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

const PATH = "/best-province-for-student-pr";
const TITLE = "Best Provinces in Canada for Student PR";
const DESCRIPTION =
  "Compare Canadian provinces for international students planning permanent residence: international student numbers, in-demand fields of study, provincial nomination allocations and how to choose.";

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

function Note({ children, icon: Icon = Info }: { children: ReactNode; icon?: LucideIcon }) {
  return (
    <p className="not-prose mt-6 flex gap-3 rounded-xl border-l-4 border-primary-600 bg-white p-4 text-[0.95rem] leading-relaxed text-ink shadow-card sm:text-base">
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-600" />
      <span>{children}</span>
    </p>
  );
}

type Field = { icon: LucideIcon; label: string; text: string };
type Province = {
  id: string;
  name: string;
  chart: { src: string; width: number; height: number };
  /** Study permit holders 2023, 2024, 2025, 2026 (to September) */
  permits: [number, number, number, number];
  intro: string;
  fields: [Field, Field, Field];
  tip: string;
};

const provinces: Province[] = [
  {
    id: "manitoba",
    name: "Manitoba",
    chart: { src: "/images/provinces/manitoba-chart-e95a1645.webp", width: 1800, height: 745 },
    permits: [19235, 15270, 13310, 9225],
    intro:
      "Manitoba is a good option for students who want to build a career in health care, education, manufacturing or agriculture. Winnipeg offers universities, colleges, hospitals and employers in a wide range of industries. Brandon and smaller communities also offer opportunities in agriculture, health care and technical work. According to Manitoba’s Labour Market Outlook 2025–2029, the province expects about 4,000 openings for nurse aides and related workers, 3,000 for elementary and kindergarten teachers, 2,900 for registered and psychiatric nurses, and 2,300 for early childhood educators and assistants.",
    fields: [
      { icon: HeartPulse, label: "Health care", text: "Nursing, practical nursing, health care aide and medical laboratory studies." },
      { icon: GraduationCap, label: "Education and community services", text: "Early childhood education, teacher education and social services." },
      {
        icon: Sprout,
        label: "Industrial and agricultural studies",
        text: "Industrial mechanic (millwright), welding, electrical technology, agricultural technology and food processing.",
      },
    ],
    tip: "Look for programs with practical training, clinical placements or links to local employers. Consider employment opportunities outside Winnipeg as well. Studying in Manitoba and building a career in a field that the province needs may support your long-term plans.",
  },
  {
    id: "alberta",
    name: "Alberta",
    chart: { src: "/images/provinces/alberta-chart-1b173904.webp", width: 1800, height: 746 },
    permits: [42230, 39630, 33700, 25905],
    intro:
      "Alberta offers opportunities in both large cities and smaller communities. Calgary and Edmonton have hospitals, engineering firms, technology companies and other major employers. Agriculture, energy, construction and manufacturing are also important parts of the provincial economy. The Government of Alberta identified health care, technology, construction, manufacturing, aviation and agriculture as priority sectors in 2026.",
    fields: [
      { icon: HeartPulse, label: "Health care", text: "Nursing, practical nursing, paramedicine and medical laboratory studies." },
      {
        icon: HardHat,
        label: "Construction and industry",
        text: "Civil engineering, electrical engineering technology, power engineering, heating, ventilation and air conditioning and industrial mechanics.",
      },
      {
        icon: Cpu,
        label: "Technology and agriculture",
        text: "Cybersecurity and computer science, aviation maintenance, agricultural technology and automation.",
      },
    ],
    tip: "Choose an occupation within a priority sector rather than assuming that every course in that sector will lead to a job. Check local job openings, especially if you are considering work in smaller communities or industries affected by changes in the economy.",
  },
  {
    id: "british-columbia",
    name: "British Columbia",
    chart: { src: "/images/provinces/british-columbia-chart-ebc451b6.webp", width: 1800, height: 745 },
    permits: [127275, 101715, 76780, 54035],
    intro:
      "British Columbia offers a wide range of universities, colleges and career opportunities. The province needs workers in health care, construction, skilled trades and child care. WorkBC’s 2025–2035 forecast expects about 72,070 job openings across 15 leading skilled trades, including 10,420 for carpenters. Job Bank also identifies ongoing health care workforce needs, including nursing and home support.",
    fields: [
      {
        icon: HeartPulse,
        label: "Health care and child care",
        text: "Registered and practical nursing, health care support, early childhood education.",
      },
      {
        icon: HardHat,
        label: "Construction and skilled trades",
        text: "Carpentry, plumbing, electrical, heating, ventilation and air conditioning, heavy equipment and automotive service.",
      },
      { icon: Cpu, label: "Technical careers", text: "Civil engineering, construction management and selected computer science programs." },
    ],
    tip: "Vancouver and Victoria offer many study options but can be expensive. Consider other cities, including Nanaimo, Kamloops and Prince George. Check the job outlook for your exact profession, particularly if you are considering technology or engineering.",
  },
  {
    id: "saskatchewan",
    name: "Saskatchewan",
    chart: { src: "/images/provinces/saskatchewan-chart-c4aeaf5b.webp", width: 1800, height: 795 },
    permits: [12095, 9410, 7755, 5960],
    intro:
      "Saskatchewan is especially relevant for students interested in agriculture, mining, energy, manufacturing and health care. Regina and Saskatoon offer major educational institutions, while regional communities need workers in industries that support the provincial economy. The Government of Saskatchewan announced that at least half of its 2026 provincial nomination spaces would be reserved for priority sectors, including health care, agriculture, skilled trades, energy, mining, manufacturing and technology.",
    fields: [
      { icon: Sprout, label: "Agriculture and food systems", text: "Agronomy, agricultural technology, animal science and food processing." },
      {
        icon: Pickaxe,
        label: "Resources and industrial trades",
        text: "Mining engineering, electrical and instrumentation technology, heavy equipment maintenance, welding.",
      },
      {
        icon: HeartPulse,
        label: "Health and applied technology",
        text: "Nursing, medical laboratory sciences, health care support and selected computer and technical programs.",
      },
    ],
    tip: "Choose programs that prepare you for specific jobs in these industries. For example, agricultural technology or industrial maintenance may be more closely connected to the province’s needs than a general management program. Consider where you would genuinely want to live and work after graduating.",
  },
  {
    id: "ontario",
    name: "Ontario",
    chart: { src: "/images/provinces/ontario-chart-a02ff5f2.webp", width: 1800, height: 791 },
    permits: [363160, 248405, 163545, 106435],
    intro:
      "Ontario has the largest international student figures in the original charts. It offers many universities, colleges, hospitals, research institutions, businesses and manufacturers. Job Bank reports that Ontario’s health care and social assistance sector employed about 1.01 million people in 2024 and expected continued growth in 2025–2027. Early childhood education and selected construction trades also offer opportunities, depending on the region.",
    fields: [
      {
        icon: HeartPulse,
        label: "Health and social services",
        text: "Nursing, medical laboratory science, respiratory therapy and social work.",
      },
      { icon: GraduationCap, label: "Education", text: "Early childhood education, special education and teacher education." },
      {
        icon: HardHat,
        label: "Construction and applied science",
        text: "Electrical, plumbing, heating, ventilation and air conditioning, civil engineering and selected technical programs.",
      },
    ],
    tip: "Ontario is a large province, and job opportunities vary between cities. Compare Toronto, Ottawa, Waterloo, Hamilton, London and other communities. Consider tuition, rent and competition for entry-level jobs. Choose a program that provides job-specific skills rather than relying on a popular course name.",
  },
  {
    id: "quebec",
    name: "Quebec",
    chart: { src: "/images/provinces/quebec-chart-8d1864c0.webp", width: 1800, height: 745 },
    permits: [78685, 72790, 61085, 43605],
    intro:
      "Quebec offers strong educational opportunities in Montréal, Québec City and other communities. Its 2026 provincial labour market assessment identifies shortages in selected health care occupations, including respiratory therapy and cardiovascular technology. There are also opportunities in construction, technical industries and education, depending on the profession and location. French-language skills are especially important because many employers and professional regulators require them.",
    fields: [
      { icon: HeartPulse, label: "Health care", text: "Practical nursing, respiratory therapy, cardiovascular technology and paramedicine." },
      {
        icon: Wrench,
        label: "Construction and technical programs",
        text: "Electrical trades, selected construction occupations, industrial maintenance.",
      },
      {
        icon: GraduationCap,
        label: "Education and applied studies",
        text: "Early childhood education and specialized engineering or computing, subject to local job outlook.",
      },
    ],
    tip: "If you are considering Quebec, start learning French early and check the language requirements for both your profession and future immigration plans. Quebec has its own immigration selection rules, so do not assume that the requirements are the same as in other provinces.",
  },
  {
    id: "new-brunswick",
    name: "New Brunswick",
    chart: { src: "/images/provinces/new-brunswick-chart-44db1628.webp", width: 1800, height: 795 },
    permits: [10935, 8105, 8080, 6370],
    intro:
      "New Brunswick is worth considering for students who want to study and work in a smaller province. Fredericton, Moncton and Saint John offer different opportunities in education, health care, manufacturing and technology. The Government of New Brunswick identified about 13,000 expected manufacturing job openings from 2025 to 2034. Its education workforce strategy also identifies a need for teachers, social workers, speech-language pathologists and school psychologists.",
    fields: [
      { icon: HeartPulse, label: "Health and education", text: "Nursing, social work, speech-language pathology and teacher education." },
      {
        icon: Factory,
        label: "Manufacturing and trades",
        text: "Industrial electrical, welding, industrial mechanics, machining and automation.",
      },
      {
        icon: Cpu,
        label: "Applied technology",
        text: "Information technology and cybersecurity where specific local employers and opportunities are identified.",
      },
    ],
    tip: "English and French can help you access more jobs in the province. Explore study programs connected to local employers and check whether they include practical training or placements.",
  },
  {
    id: "nova-scotia",
    name: "Nova Scotia",
    chart: { src: "/images/provinces/nova-scotia-chart-6f46ed59.webp", width: 1800, height: 795 },
    permits: [16020, 10875, 9240, 7175],
    intro:
      "Nova Scotia has a strong university sector, particularly in Halifax. The province also needs workers in health care, child care, construction and technical industries. Nova Scotia’s Occupational Demand information identifies opportunities for early childhood educators, carpenters and industrial mechanics. Job Bank expects health care employment in Atlantic Canada to continue growing in 2026–2028.",
    fields: [
      {
        icon: HeartPulse,
        label: "Health care",
        text: "Nursing, continuing care assistance, paramedicine and pharmacy technician training.",
      },
      { icon: GraduationCap, label: "Education", text: "Early childhood education and early learning support." },
      { icon: HardHat, label: "Construction and industry", text: "Carpentry, industrial mechanics, welding and building systems." },
    ],
    tip: "Look beyond Halifax when researching jobs. Regional health authorities, construction companies and other employers may offer opportunities in smaller communities. Confirm your program’s eligibility for a PGWP and any professional certification requirements.",
  },
  {
    id: "prince-edward-island",
    name: "Prince Edward Island",
    chart: { src: "/images/provinces/prince-edward-island-chart-53b244a4.webp", width: 1800, height: 795 },
    permits: [3060, 2165, 1935, 1325],
    intro:
      "Prince Edward Island has fewer international student permits than the other provinces in the original charts. The Government of Prince Edward Island identifies health care, trades, manufacturing and other industries facing labour shortages as priorities. Its 2026 invitation information also states that international graduates from certain local institutions were prioritized in invitations. Job Bank rates the 2026–2028 outlook for early childhood educators and assistants as very good.",
    fields: [
      { icon: HeartPulse, label: "Health care", text: "Nursing, practical nursing, health care support and patient care support." },
      {
        icon: Factory,
        label: "Trades and manufacturing",
        text: "Carpentry, electrical work, industrial mechanics and food production technology.",
      },
      { icon: GraduationCap, label: "Education", text: "Early childhood education and child-care support." },
    ],
    tip: "A smaller province does not automatically mean that obtaining permanent residence is easier. Check whether there are enough employers in your chosen field and whether the jobs are available throughout the year. Training that meets a local need may help you build a stronger career.",
  },
  {
    id: "newfoundland-and-labrador",
    name: "Newfoundland and Labrador",
    chart: { src: "/images/provinces/newfoundland-and-labrador-chart-60de5c66.webp", width: 1800, height: 725 },
    permits: [4135, 3385, 3225, 2645],
    intro:
      "Newfoundland and Labrador is worth considering for students interested in health care, early childhood education and industrial or marine-related careers. The provincial labour market information for 2026–2028 identifies good job prospects for licensed practical nurses, nurse aides and industrial electricians. The province also has a need for particular health care workers.",
    fields: [
      { icon: HeartPulse, label: "Health care", text: "Nursing, practical nursing, paramedicine and health care support studies." },
      { icon: GraduationCap, label: "Education", text: "Early childhood education, child development and related services." },
      {
        icon: Wrench,
        label: "Technical and industrial studies",
        text: "Industrial electrical technology, mechanical maintenance and selected marine or resource-related programs.",
      },
    ],
    tip: "Check where jobs are located, as employment opportunities in St. John’s may differ from smaller communities. Some jobs are connected to specific industrial projects or require professional certification. Consider whether your program provides the training and practical skills you need for these roles.",
  },
];

const fmt = (n: number) => n.toLocaleString("en-US");

const chooseSteps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Target,
    title: "Identify the job you want.",
    body: "Think about the specific occupations your program can prepare you for. Read job descriptions and understand the qualifications employers expect.",
  },
  {
    icon: TrendingUp,
    title: "Check employment opportunities.",
    body: "Use Government of Canada Job Bank and provincial labour market reports to compare job prospects in the provinces and cities you are considering. Look at both current job openings and future demand.",
  },
  {
    icon: FileCheck2,
    title: "Confirm post-graduation work permit eligibility.",
    body: "Check IRCC’s official information and confirm with the school before paying tuition. Not every program at an eligible institution qualifies. The length of your program and the language and field-of-study requirements may also affect your eligibility.",
  },
  {
    icon: ListChecks,
    title: "Understand professional requirements.",
    body: "Nursing, medicine, engineering, teaching, psychology and many trades may require a provincial licence, certification or additional training. Find out what is required before enrolling.",
  },
  {
    icon: Calculator,
    title: "Compare education and living costs.",
    body: "Check tuition, housing, transportation and other expenses for the full length of your program. Statistics Canada publishes average tuition fees across provinces, but your actual costs depend on the institution, program and community.",
  },
  {
    icon: GraduationCap,
    title: "Plan for your future, not only permanent residence.",
    body: "Choose a program that provides useful qualifications and realistic employment opportunities even if immigration requirements change before you graduate. Keep your study permit valid and follow its conditions.",
  },
];

// [province, study permit holders, PNP allocation, PNP %]
const PNP: [string, number, number, number][] = [
  ["British Columbia", 54035, 6254, 12],
  ["Alberta", 25905, 6603, 25],
  ["Saskatchewan", 5960, 5261, 88],
  ["Manitoba", 9225, 8000, 87],
  ["Ontario", 106435, 14119, 13],
  ["New Brunswick", 6370, 4899, 77],
  ["Nova Scotia", 7175, 5709, 79],
  ["Prince Edward Island", 1325, 1791, 135],
  ["Newfoundland and Labrador", 2645, 2854, 108],
];
const PNP_MAX = 135;

function PnpBar({ pct, color, strong }: { pct: number; color: string; strong?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="relative h-2 w-full max-w-36 min-w-16 flex-1 overflow-hidden rounded-full" style={{ background: `color-mix(in srgb, ${color} 15%, #fff)` }}>
        <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${Math.max(6, (pct / PNP_MAX) * 100)}%`, background: color }} />
      </span>
      <span className={`w-9 text-right tabular-nums ${strong ? "font-extrabold" : "font-bold"}`}>{pct}</span>
    </span>
  );
}

const faqs = [
  {
    q: "Which province in Canada is best for permanent residence for international students?",
    a: "There is no single province that is best for every international student. Manitoba, Saskatchewan, Alberta and the Atlantic provinces may offer attractive opportunities depending on the student's field of study, qualifications, employment prospects and provincial immigration requirements.",
  },
  {
    q: "Does studying in a province with fewer international students improve my chances of getting PR?",
    a: "A smaller international student population may mean less competition for certain opportunities. However, smaller provinces may also have fewer employers. Students should consider both local labour market demand and provincial immigration priorities rather than student numbers alone.",
  },
  {
    q: "Which fields of study offer better opportunities for future permanent residence?",
    a: "Health care, early childhood education, social services, skilled trades, engineering technology and agriculture are worth considering where there is demonstrated workforce demand. Employment prospects vary by province and occupation.",
  },
  {
    q: "Does studying in a particular province guarantee permanent residence?",
    a: "No. Completing a Canadian degree or diploma does not automatically qualify a student for permanent residence. Graduates must independently meet the requirements of an available immigration program.",
  },
  {
    q: "Can I study in one province and apply for permanent residence in another?",
    a: "Yes, provided you meet the immigration requirements of the other province. However, some provincial immigration programs give preference to graduates of local institutions or require specific employment experience or connections to the province.",
  },
  {
    q: "Is it better to choose a university degree or a college diploma for future PR?",
    a: "Both can provide valuable career opportunities. However, graduates of bachelor's, master's and doctoral degree programs are exempt from the PGWP field-of-study requirement. Certain college diploma and certificate programs must meet this requirement. Students should also consider program duration, professional qualifications and employment opportunities.",
  },
  {
    q: "How can I find out which occupations are in demand in a particular province?",
    a: "The Government of Canada's Job Bank provides employment outlooks, wages and job opportunities by occupation, province and economic region. Students can also consult provincial labour market forecasts and official provincial immigration websites before choosing a program.",
  },
  {
    q: "Can immigration requirements change while I am studying in Canada?",
    a: "Yes. Immigration requirements, provincial nomination allocations and workforce priorities can change. Students should regularly review federal and provincial government announcements throughout their studies.",
  },
  {
    q: "Can I study in Canada if my long-term goal is permanent residence?",
    a: "Yes. Canadian immigration law recognizes the concept of dual intent, which allows a temporary resident to have a future intention of becoming a permanent resident. However, students must continue to satisfy their temporary residence requirements and leave Canada if they are no longer authorized to remain.",
  },
];

export default function BestProvinceForStudentPrPage() {
  return (
    <>
      <JsonLd data={articleSchema({ title: TITLE, description: DESCRIPTION, path: PATH, datePublished: "2026-12-29", dateModified: "2026-12-29" })} />
      <PhotoHero
        src="/images/pages/study-in-canada-5183d380.webp"
        alt="Graduate raising a Canadian flag under a Study in Canada banner, overlooking mountains, lakes and forest"
        title={TITLE}
        crumbs={[{ name: "Best Province for Student PR", href: PATH }]}
        cta={{ label: "Compare provinces", href: "#by-province" }}
        imageClassName="object-right sm:object-[70%_center]"
      />

      {/* Intro */}
      <section className="py-10 sm:py-20">
        <Container className="max-w-5xl">
          <div className="prose-guide">
            <p className="text-lg leading-relaxed sm:text-xl">
              Choosing the right province is an important part of planning your education and future in Canada. If your long-term goal is
              permanent residence (PR), it is important to choose a province where your education can lead to meaningful employment. The
              province, university and study program you choose can affect your career opportunities, the cost of your education and your
              ability to gain Canadian work experience after graduation.
            </p>
            <p>
              Canada welcomes international students across the country, but each province has different workforce needs. Some need more
              health care professionals and early childhood educators, while others have a greater need for workers in agriculture,
              manufacturing, construction, energy or skilled trades. Choosing a program that prepares you for these jobs can help you build a
              career and may support your future immigration plans.
            </p>
          </div>
        </Container>
      </section>

      <Section id="good-choice" title="What Makes a Province a Good Choice?" grey>
        <p>
          Look for a province with job opportunities in the field you intend to study, a program that prepares you for the qualifications
          employers require, and living costs that suit your budget. A smaller province may offer strong opportunities in a particular field,
          while larger provinces may have more employers and a wider range of careers.
        </p>
        <p>
          Employment and Social Development Canada’s Canadian Occupational Projection System identifies occupations that may face shortages
          in the coming years. Government of Canada Job Bank also provides job outlooks by occupation and region. Use these resources to see
          where your chosen skills are likely to be needed.
        </p>
        <p>
          Before applying, check that your exact program and institution are eligible for a post-graduation work permit (PGWP). This permit
          can allow eligible graduates to work in Canada after their studies. According to Immigration, Refugees and Citizenship Canada
          (IRCC), some programs must meet a field-of-study requirement. Graduates of bachelor’s, master’s and doctoral degree programs are
          exempt from that specific requirement, but they must still meet the other requirements.
        </p>
        <Note>
          <strong>Studying in a province does not guarantee permanent residence.</strong> The best province for you is one where you can
          complete your education, find suitable work and genuinely build your future.
        </Note>
      </Section>

      {/* Students by province + jump links */}
      <section aria-labelledby="by-province" className="py-12 sm:py-20">
        <Container className="max-w-5xl">
          <SectionHeading id="by-province" title="International Students by Province" underline />
          <div className="prose-guide">
            <p>
              The provincial charts cover study permit holders whose permits became effective in each year, based on IRCC’s monthly study
              permit data. They include all levels of study, not just university and college students. Ontario, British Columbia and Quebec
              have attracted larger numbers of international students, while Manitoba, Saskatchewan and the Atlantic provinces have attracted
              fewer.
            </p>
            <p>
              These numbers help students understand where other students have chosen to study. They do not show how many graduates obtained
              permanent residence or how likely an individual student is to obtain it.
            </p>
          </div>
          <nav aria-label="Jump to a province" className="mt-8">
            <p className="text-sm font-semibold tracking-wide text-slate uppercase">Jump to a province</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {provinces.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-primary-600 hover:text-primary-700"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#pnp"
                  className="inline-flex min-h-10 items-center rounded-full bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                >
                  Provincial nomination
                </a>
              </li>
            </ul>
          </nav>
        </Container>
      </section>

      {/* One section per province */}
      {provinces.map((p, i) => (
        <section key={p.id} aria-labelledby={p.id} className={i % 2 === 0 ? "bg-mist py-10 sm:py-16" : "py-10 sm:py-16"}>
          <Container className="max-w-5xl">
            <SectionHeading id={p.id} title={p.name} underline className="scroll-mt-24" />
            <figure className="rounded-2xl border border-line bg-white p-3 sm:p-6">
              <Image
                src={p.chart.src}
                width={p.chart.width}
                height={p.chart.height}
                sizes="(min-width: 1024px) 960px, 100vw"
                className="h-auto w-full"
                alt={`Bar chart of study permit holders in ${p.name}: ${fmt(p.permits[0])} in 2023, ${fmt(p.permits[1])} in 2024, ${fmt(p.permits[2])} in 2025 and ${fmt(p.permits[3])} in 2026 (to September 2026).`}
              />
              {/* Phones: the chart's labels get small, so repeat the figures in a readable row */}
              <dl aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5 sm:hidden">
                {p.permits.map((n, y) => (
                  <div key={y} className="rounded-lg bg-mist px-1 py-2 text-center">
                    <dt className="text-xs font-semibold text-slate">
                      {2023 + y}
                      {y === 3 ? "*" : ""}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-ink tabular-nums">{fmt(n)}</dd>
                  </div>
                ))}
              </dl>
              <figcaption className="mt-2 text-center text-sm text-slate">
                Study permit holders in {p.name}, 2023–2026
                <span className="block text-xs sm:hidden">*2026 figures to September 2026</span>
              </figcaption>
            </figure>
            <div className="prose-guide mt-8">
              <p>{p.intro}</p>
            </div>
            <h3 className="mt-6 text-lg font-bold text-ink sm:mt-8 sm:text-xl">In-demand fields of study</h3>
            <ul className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 md:grid-cols-3">
              {p.fields.map((f) => (
                <li
                  key={f.label}
                  className="rounded-xl border border-line border-l-4 border-l-(--c) bg-white p-4 sm:rounded-2xl sm:p-5 md:border-l md:border-t-4 md:border-l-line md:border-t-(--c)"
                  style={{ "--c": COLORS[i] } as CSSProperties}
                >
                  <div className="flex items-center gap-2.5 md:block">
                    <f.icon aria-hidden="true" className="size-5 shrink-0 text-primary-600 md:size-7" strokeWidth={1.75} />
                    <p className="font-bold text-ink md:mt-3">{f.label}</p>
                  </div>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/80 sm:text-base">{f.text}</p>
                </li>
              ))}
            </ul>
            <Note icon={Lightbulb}>{p.tip}</Note>
            <p className="mt-5 text-right">
              <a href="#by-province" className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary-700 hover:underline">
                <ArrowUp aria-hidden="true" className="size-4" />
                All provinces
              </a>
            </p>
          </Container>
        </section>
      ))}

      {/* How to choose */}
      <section aria-labelledby="how-to-choose" className="py-12 sm:py-20">
        <Container className="max-w-6xl">
          <SectionHeading id="how-to-choose" title="How to Choose the Right Province and Study Program" underline />
          <p className="max-w-4xl text-[1.0625rem] leading-relaxed text-ink">
            Choosing a field of study is not only about personal interests. It is also about identifying where your skills could be needed in
            Canada after graduation. The following steps can help you choose a program that supports your long-term education and career
            goals.
          </p>
          <ol className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chooseSteps.map((s, i) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-line bg-white p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white sm:size-10 sm:text-base">{i + 1}</span>
                  <s.icon aria-hidden="true" className="size-7 text-primary-600" strokeWidth={1.75} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-ink sm:mt-4">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/80 sm:mt-2 sm:text-base">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl text-[1.0625rem] leading-relaxed text-ink">
            A carefully chosen province and study program can help you gain the Canadian education, skills and work experience needed to build
            a successful career. Permanent residence remains a separate decision based on your eligibility and the requirements in place when
            you apply.
          </p>
        </Container>
      </section>

      {/* PNP */}
      <Section id="pnp" title="Provincial Nomination by Province" grey>
        <DataTable
          label="Study permit holders and provincial nomination (PNP) allocation by province"
          mobile="stack-grid"
          mobileLabels={["Province", "Study permits", "PNP allocation", "PNP %"]}
          headers={["Province", "Study Permit Holders", "Provincial Nomination (PNP) Allocation", "PNP %"]}
          rows={PNP.map(([name, permits, alloc, pct], i) => {
            const mb = name === "Manitoba";
            return {
              color: COLORS[i],
              cells: [mb ? <strong key="n">{name}</strong> : name, fmt(permits), fmt(alloc), <PnpBar key="b" pct={pct} color={COLORS[i]} strong={mb} />],
              bold: [mb, mb, mb, false],
              numeric: [false, true, true, false],
            };
          })}
        />
        <Note>
          <strong>Note:</strong> Students may consider universities in provinces that offer better opportunities for permanent residence. PNP
          % shows each province’s nomination allocation as a percentage of its study permit holders.
        </Note>
        <p className="mt-8">
          The Provincial Nominee Program (PNP) allows Canadian provinces and territories to nominate individuals who have the education,
          skills and work experience needed to contribute to their economies and who intend to live in the respective province or territory.
          Each province has its own eligibility requirements, immigration priorities and annual nomination limits.
        </p>
        <p>
          According to Canada&apos;s 2027–2029 Immigration Levels Plan, the federal government has set an annual admission target of 95,000
          permanent residents under the Provincial Nominee Program for each of the three years.
        </p>
        <p>
          For international students, understanding provincial nomination opportunities before selecting a university or study program can
          help with long-term immigration planning. Provinces such as Manitoba, Saskatchewan and the Atlantic provinces are worth considering
          because of their workforce needs in health care, education, agriculture, manufacturing and skilled trades.
        </p>
        <p>
          When comparing provinces, students should consider the number of international students, provincial nomination allocations,
          employment opportunities, in-demand occupations and the cost of living. However, nomination allocations are not reserved
          exclusively for international graduates and should not be interpreted as permanent residence approval rates.
        </p>
        <p>
          Students should select a province where their educational qualifications can meet local workforce needs, allowing them to develop
          relevant skills, gain Canadian work experience and potentially qualify for permanent residence in the future.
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
                Choosing the right province, university and study program can significantly influence your career prospects and future
                opportunities for permanent residence in Canada. A well-informed decision should consider your academic background, financial
                circumstances, provincial labour market needs and long-term immigration goals.
              </p>
              <p>
                At CanEdu, we help international students make informed educational and immigration decisions with professional legal
                guidance from our legal advisor, Dr. Muhammad Abrar, a Canadian immigration lawyer and founder of{" "}
                <a href="https://amcaim.ca/" target="_blank" rel="noopener noreferrer">
                  A&amp;M Canadian Immigration Law Corporation<span className="sr-only"> (opens in a new tab)</span>
                </a>
                . His expertise in Canadian immigration law helps students make well-informed decisions about their study permit applications,
                educational choices and potential pathways to permanent residence. Our services include assessing your study plans, identifying
                potential immigration opportunities and preparing a comprehensive Statement of Purpose (SOP) and supporting documentation for
                your study permit application.
              </p>
              <p>
                Our experience includes successful study permit applications involving previous refusals, career changes, professional
                studies, academic interruptions, extensions and restoration. Read{" "}
                <a href="https://amcaim.ca/successful-study-permit-cases/" target="_blank" rel="noopener noreferrer">
                  Our Successful Study Permit Cases<span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                for selected examples of our work.
              </p>
              <p>
                Contact CanEdu for professional guidance on planning your education, preparing your study permit application and
                understanding your future permanent residence opportunities in Canada.
              </p>
            </div>
            <Button href="/contact" variant="white" size="lg" className="mt-8 w-full sm:w-auto">
              Speak to an Advisor
            </Button>
          </div>
        </Container>
      </section>

      <div className="border-t border-line bg-mist">
        <Faq faqs={faqs} title="Frequently Asked Questions" id="province-faq" />
      </div>

      <LeadFormSection />
    </>
  );
}
