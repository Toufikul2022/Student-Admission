/** Our Team page. Photos: public/images/team/ (4:5 portraits; use a NEW file name when replacing one). */
export type TeamMember = {
  slug: string;
  name: string;
  /** Name in the member's own script, with its language code */
  native?: { text: string; lang: string };
  role: string;
  photo: string;
  bio: string[];
};

export const lead = {
  name: "Dr. Muhammad Abrar",
  title: "Barrister & Solicitor",
  photo: "/images/team/muhammad-abrar-71e20853.webp",
  phone: "+1 (204) 442-2786",
  email: "doctor@amcaim.ca",
  profileUrl: "https://amcaim.ca/dr-muhammad-abrar/",
  facts: [
    { title: "Education", text: "PhD Law, University of Glasgow, UK, LLM (Corporate Law), IIUI, LLB, IIUI" },
    {
      title: "Professional Association",
      text: "Law Society of Ontario, Canadian Bar Association, Ontario Bar Association, Member-at-Large (2017-18) Entertainment, Media & Communication Law Section, The Canadian Bar Association, Ottawa, ON, Canada",
    },
    { title: "Call to Bar", text: "2019" },
  ],
} as const;

export const team: TeamMember[] = [
  {
    slug: "anam-khalil",
    name: "Anam Khalil",
    role: "Accountant",
    photo: "/images/team/anam-khalil-48bd60cc.webp",
    bio: [
      "Anam Khalil is the Accountant at A&M Canadian Immigration Law Corporation. With more than ten years of professional experience, including seven years at the U.S. Consulate in Jeddah, she manages accounting and office operations, bookkeeping, payroll support, expenses, and administrative systems. She holds a Master’s degree in Human Resource Management and a Bachelor’s degree in Commerce and is currently pursuing CPA studies. She is fluent in English, Arabic, Urdu, and Punjabi.",
    ],
  },
  {
    slug: "junaidullah-mridha",
    name: "Junaidullah Mridha",
    native: { text: "জুনায়েদউল্লাহ মৃধা", lang: "bn" },
    role: "Legal Administrative Assistant (Manitoba Provincial Nominee Program)",
    photo: "/images/team/junaidullah-mridha-a426ce94.webp",
    bio: [
      "Junaidullah Mridha is a dedicated Legal Administrative Assistant with a robust educational foundation of a comprehensive four-year bachelor’s program. His academic journey has equipped him with a deep understanding of the nuances and complexities inherent in immigration law and procedures. In his current role, Junaidullah specializes in managing Provincial Nominee Programs (PNP) applications, showcasing his proficiency and expertise in navigating the intricate immigration landscape.",
      "Junaidullah is known for his commitment to ensuring a smooth and efficient immigration process for individuals looking to start a new chapter of their lives in a different country. His approach is marked by meticulous attention to detail, comprehensive knowledge of immigration policies, and a deep empathy for his clients’ unique situations. Junaidullah’s dedication to his role not only makes him an invaluable asset to his team at A&M Canadian Immigration Law Corporation, but also a reliable guide for those embarking on the often-challenging journey of immigration.",
    ],
  },
  {
    slug: "muhammad-saboor",
    name: "Muhammad Saboor",
    role: "Event Coordinator",
    photo: "/images/team/muhammad-saboor-b90d98ac.webp",
    bio: [
      "Sabur, a Grade 10 student at Pembina Trails Collegiate, is a passionate and dedicated Event Coordinator providing pro bono services for A&M Canadian Immigration Law Corporation. Despite his young age, Sabur has shown remarkable dedication and organizational expertise, successfully planning and executing various events, including career networking sessions, summer internships, and specialized workshops.",
      "As a proud and young Canadian national, Sabur brings a fresh perspective to the team, and he ensures every event he coordinates is impactful and meticulously organized.",
    ],
  },
  {
    slug: "muhammad-absar",
    name: "Muhammad Absar",
    role: "Legal Research Analyst",
    photo: "/images/team/muhammad-absar-8573e3ca.webp",
    bio: [
      "Immigration Case Law Research Analyst at A&M Canadian Immigration Law Corporation, specializing in Canadian immigration research and case law analysis.",
      "Under the supervision of Dr. Muhammad Abrar, Absar conducts comprehensive legal research on Canadian immigration law, reviews and analyzes relevant case law and policy developments, and prepares research summaries and internal resources that support effective case preparation and legal strategy.",
    ],
  },
  {
    slug: "saiful-bahar-auni",
    name: "Saiful Bahar Auni",
    role: "Administrative & Immigrant Investors Program Coordinator",
    photo: "/images/team/saiful-bahar-auni-31cff0d9.webp",
    bio: [
      "Saiful Bahar Auni is serving as an Administrative & Immigrant Investors Program Coordinator at A&M Canadian Immigration Law Corporation. As a graduate of the Asper School of Business at the University of Manitoba, he possesses a deep understanding of complex business and economic principles. In his role, he extensively manages and coordinates both administrative tasks and immigrant investors program. His profound knowledge of administrative processes and the intricacies of immigrant investor programs allows him to execute his responsibilities with exceptional expertise and efficiency.",
    ],
  },
  {
    slug: "awais-rashid-saleem",
    name: "Awais Rashid Saleem",
    native: { text: "ਅਵੈਸ ਰਸ਼ੀਦ ਸਲੀਮ", lang: "pa" },
    role: "Accounting Technician",
    photo: "/images/team/awais-rashid-saleem-2ebdc0f2.webp",
    bio: [
      "Awais Rashid Saleem serves as an Accounting Technician at A&M Canadian Immigration Law Corporation. He holds a Bachelor of Science in Information Technology and a professional diploma. His technical background and administrative experience help him maintain accurate financial records, organize supporting documents, and use accounting software to support the firm’s daily operations.",
      "His responsibilities include recording transactions, preparing invoices, tracking payments, and reconciling accounts. He also assists with financial reporting and reviews entries against supporting documents to identify discrepancies. Fluent in English, Urdu, Punjabi, and Hindi, Awais helps clients understand their invoices and works closely with colleagues to resolve billing questions. He brings care and discretion to conversations about financial matters and handles each inquiry with respect for the client’s privacy.",
    ],
  },
  {
    slug: "sakhil-khan",
    name: "Sakhil Khan",
    role: "Market Researcher – Corporate Immigration",
    photo: "/images/team/sakhil-khan-bf94eafa.webp",
    bio: [
      "Sakhil Khan holds a degree in Economics and Business Management from the University of Manitoba. His skills in economic theory, quantitative analysis, and critical thinking gave him a strong foundation to excel in his role as Market Researcher – Corporate Immigration at A&M Canadian Immigration Law Corporation.",
      "In his position, Sakhil identifies and analyzes market trends, evaluates client demographics, and provides insights. His responsibilities include conducting detailed research on immigration patterns, assessing competitive landscapes, and supporting the development of data-driven strategies to enhance client services. Sakhil’s dedication to leveraging research for actionable insights reflects his commitment to our mission of delivering effective immigration solutions.",
    ],
  },
  {
    slug: "zaheeb-khan",
    name: "Zaheeb Khan",
    role: "Analyst-Market Research",
    photo: "/images/team/zaheeb-khan-026e5575.webp",
    bio: [
      "Zaheeb Khan successfully completed his bachelor’s program in Economics and Mathematics, which provided him with a solid foundation in these essential disciplines. Building on this, he pursued a master’s degree in economics and econometrics from the University of Manitoba, where he honed his analytical and quantitative skills through rigorous coursework and research. His academic journey equipped him with a deep understanding of economic theories and advanced statistical methods. Zaheeb now applies his expertise at A&M Canadian Immigration Law Corporation, contributing valuable insights to the organization.",
    ],
  },
  {
    slug: "yacine-azaiz",
    name: "Yacine Azaiz",
    role: "Digital Marketing Assistant",
    photo: "/images/team/yacine-azaiz-0d08bdd8.webp",
    bio: [
      "Yacine Azaiz is a Digital Marketing Assistant at A&M Canadian Immigration Law Corporation, bringing over 17 years of international professional experience in Information Technology, systems administration, and technical management. He holds a master’s degree in Computer Science, specializing in Advanced Information Systems, and is currently pursuing a Diploma in Business Administration with a concentration in Marketing at the Université de Saint-Boniface in Winnipeg, Manitoba. His diverse academic and professional background combines technical expertise, analytical thinking, and an understanding of business operations.",
      "At A&M Canadian Immigration Law Corporation, Yacine leverages his extensive IT background, digital marketing expertise, and international experience to strengthen the firm's digital presence, enhance its online visibility, and support its communication strategies.",
    ],
  },
];
