/**
 * Content of /admission-in-canada/universities-admissions-scholarships, generated from the document
 * "Studying in Canada: Universities, Admissions and Scholarships".
 * Rich text = an array of plain strings and [link text, url] pairs.
 */
export type Rich = (string | [text: string, href: string])[];
export type Item = { label: string; text: Rich };
export type University = { id: string; name: string; about: Rich; programs: Rich; funding: Rich };
export type Province = { id: string; name: string; intro: Rich[]; universities: University[]; outro: Rich[] };

export const introText: Rich[] = [
  [
    "Choosing the right university is one of the most important decisions international students make when planning their education in Canada. With a wide range of internationally recognized universities offering bachelor’s, master’s and doctoral degree programs, students have the opportunity to pursue quality education, develop professional skills and gain valuable research and practical experience."
  ],
  [
    "When selecting a university, students should consider more than its academic reputation or global ranking. Program availability, admission requirements, tuition fees, living expenses, scholarship opportunities, research facilities and graduate employment prospects are equally important. Students who intend to build their future in Canada should also consider post-graduation work permit (PGWP) eligibility, provincial labour market needs and potential pathways to permanent residence."
  ],
  [
    "This guide provides comprehensive information on Canadian universities, academic intakes, admission requirements and the documents required to apply as an international student. It also presents Canada’s highest-ranked universities according to the QS World University Rankings, alongside leading universities across all ten provinces, their academic strengths, popular fields of study and available scholarship and funding opportunities."
  ],
  [
    "Particular attention is given to graduate funding opportunities, including master’s and doctoral scholarships, research fellowships, teaching assistantships and research assistantships, which may help international students reduce the financial cost of pursuing higher education in Canada."
  ],
  [
    "Understanding these factors before applying can help students make informed academic and financial decisions, select a university that aligns with their career aspirations and establish a realistic plan for their education and long-term future in Canada."
  ]
];

export const intakesText: Rich[] = [
  [
    "Canadian universities generally organize their academic year into three terms. An intake is the term in which a student begins a program. The number of available programs, admission deadlines and scholarship opportunities depends on the institution and level of study."
  ],
  [
    "International students are encouraged to begin preparing for their studies in Canada approximately 12 to 18 months before their intended intake. Early preparation provides sufficient time to research universities, compare study programs, understand admission requirements, identify scholarship opportunities and develop a realistic financial plan."
  ],
  [
    "For example, students planning to begin their studies in September 2028 should start researching universities and programs in early 2027. Over the following months, they should prepare for English or French language proficiency tests, collect academic transcripts, obtain letters of recommendation and prepare any program-specific documents. Students applying for research-based master’s or doctoral programs may also need to identify potential academic supervisors and prepare research proposals."
  ],
  [
    "Application deadlines vary depending on the university, study program and academic intake. Scholarship and graduate funding deadlines may be considerably earlier than general admission deadlines. Applying early can provide students with a wider selection of programs, greater access to funding opportunities and sufficient time to prepare their study permit applications after receiving a Letter of Acceptance (LOA)."
  ],
  [
    "Students should also plan for tuition fees, accommodation, transportation, health insurance and other living expenses. Those arriving during the winter intake should consider Canada's winter climate and associated expenses when preparing for their arrival."
  ]
];

export const permitIntroText: Rich[] = [
  [
    "University admission and study permit approval are separate processes. An institution assesses your academic suitability, while Immigration, Refugees and Citizenship Canada (IRCC) determines whether you meet the requirements for a study permit."
  ]
];

export const admissionItems: Item[] = [
  {
    "label": "Passport",
    "text": [
      "A valid passport or other accepted identity document."
    ]
  },
  {
    "label": "Academic records",
    "text": [
      "Secondary and post-secondary transcripts, degree certificates and any translations required by the institution."
    ]
  },
  {
    "label": "Language proficiency",
    "text": [
      "Accepted English or French test results, such as IELTS, TOEFL, PTE or Duolingo, depending on the institution and program."
    ]
  },
  {
    "label": "Statement of purpose",
    "text": [
      "An academic statement explaining your interests, qualifications and reasons for selecting the program, where required."
    ]
  },
  {
    "label": "References",
    "text": [
      "Academic or professional recommendation letters, particularly for graduate programs."
    ]
  },
  {
    "label": "Résumé or curriculum vitae (CV)",
    "text": [
      "A summary of education, employment, research and relevant achievements."
    ]
  },
  {
    "label": "Research proposal and supervisor",
    "text": [
      "Thesis-based master’s and doctoral applicants may need a proposal, research statement or prospective supervisor."
    ]
  },
  {
    "label": "Additional documents",
    "text": [
      "Certain programs require a portfolio, interview, GRE or GMAT results, or other evidence."
    ]
  }
];

export const permitItems: Item[] = [
  {
    "label": "Letter of Acceptance (LOA)",
    "text": [
      "An official admission document from a ",
      [
        "designated learning institution (DLI)",
        "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
      ],
      ", a school authorized by a province or territory to host international students."
    ]
  },
  {
    "label": "Provincial or Territorial Attestation Letter (PAL/TAL)",
    "text": [
      "Required for many applicants; confirms space within the province or territory’s study permit allocation. Since January 1, 2026, qualifying degree-granting master’s and doctoral programs at public DLIs are exempt. Quebec generally requires a Québec Acceptance Certificate (CAQ), subject to exemptions."
    ]
  },
  {
    "label": "Proof of financial support",
    "text": [
      "Applicants must demonstrate that they can pay tuition, living expenses and transportation without relying on employment in Canada. For applications submitted from September 1, 2026, a single applicant outside Quebec requires $23,448 for annual living expenses, excluding tuition and transportation. Additional funds are required for accompanying family members. Demonstrate sufficient funds for the first year and explain how the remainder of the program will be financed."
    ]
  },
  {
    "label": "Financial evidence",
    "text": [
      "Depending on the circumstances, this may include bank statements covering the past six months, evidence of the source of funds, education loans, scholarships, Guaranteed Investment Certificates (GICs), tuition receipts and proof of financial sponsorship. Explain significant deposits with supporting records."
    ]
  },
  {
    "label": "Medical examination and police certificate",
    "text": [
      "May be required depending on your circumstances, intended activities and immigration instructions."
    ]
  },
  {
    "label": "Application forms, photographs and biometrics",
    "text": [
      "Submit the documents listed in your personalized checklist. Biometrics are fingerprints and a photograph, where required."
    ]
  },
  {
    "label": "Application fees",
    "text": [
      "The study permit fee is $150 and the individual biometrics fee is $85, where required."
    ]
  }
];

export const permitText: Rich[] = [
  [
    "A study permit applicant must also satisfy the officer that they will leave Canada at the end of their authorized stay if they do not obtain further authorization. A letter of acceptance or scholarship does not guarantee study permit approval."
  ]
];

export const rankingsText: Rich[] = [
  [
    "The ",
    [
      "QS World University Rankings 2027",
      "https://www.topuniversities.com/university-rankings-articles/world-university-rankings/top-universities-canada"
    ],
    " compare institutions using measures that include academic and employer reputation, research performance and international engagement. The following are the ten highest-ranked Canadian universities in the 2027 edition. An equals sign (=) preceding a ranking indicates that two or more universities share the same position in the QS World University Rankings."
  ],
  [
    "Rankings are a useful starting point, but they do not necessarily reflect the strength of a particular program, the availability of graduate supervision, scholarship funding, employment prospects or immigration eligibility. Students should compare these factors before selecting a university."
  ]
];

export const whyItems: Item[] = [
  {
    "label": "Recognized qualifications",
    "text": [
      "Canadian universities offer academic and professional degrees across a wide range of disciplines, including opportunities to pursue advanced research."
    ]
  },
  {
    "label": "Research and applied learning",
    "text": [
      "Graduate students may participate in funded research, teaching assistantships, laboratory work and co-operative education, depending on their program."
    ]
  },
  {
    "label": "Work during studies",
    "text": [
      "Eligible international students may work off campus for up to 24 hours per week during regular academic sessions and unlimited hours during eligible scheduled breaks, subject to applicable requirements."
    ]
  },
  {
    "label": "Work after graduation",
    "text": [
      "A Post-Graduation Work Permit (PGWP) may allow eligible graduates to work in Canada for up to three years. Eligibility depends on the specific institution, program and applicable requirements, including language proficiency and, where relevant, field of study."
    ]
  },
  {
    "label": "Diverse communities",
    "text": [
      "International students can develop professional networks and gain experience in multicultural academic and community settings."
    ]
  }
];

export const whyText: Rich[] = [
  [
    "Students should also plan carefully for tuition, accommodation, transportation, winter conditions and competitive admissions. Part-time work should not be relied upon to fund an entire education. Graduation and a PGWP do not guarantee permanent residence."
  ]
];

export const fundingItems: Item[] = [
  {
    "label": "Canada Graduate Research Scholarship – Doctoral (CGRS-D)",
    "text": [
      "$40,000 per year for up to three years. International applicants may be eligible, subject to requirements including enrolment at an eligible Canadian institution by the application deadline."
    ]
  },
  {
    "label": "Canada Graduate Research Scholarship – Master’s (CGRS-M)",
    "text": [
      "$27,000 for one year. Eligibility is restricted to Canadian citizens, permanent residents and protected persons."
    ]
  },
  {
    "label": "Study in Canada Scholarships",
    "text": [
      [
        "EduCanada’s program",
        "https://www.educanada.ca/scholarships-bourses/news-nouvelles/2026/2026-01-22-1.aspx?lang=eng"
      ],
      " supports short-term study or research exchanges for eligible students, rather than full degrees. The Canadian host institution applies."
    ]
  },
  {
    "label": "Ontario Graduate Scholarship (OGS)",
    "text": [
      "Merit-based funding for graduate study at participating Ontario institutions, with a limited number of awards for eligible international students."
    ]
  },
  {
    "label": "Quebec Merit Scholarship Program for Foreign Students",
    "text": [
      [
        "Competitive provincial awards",
        "https://www.quebec.ca/en/education/study-quebec/financial-assistance-international-students/merit-scholarships"
      ],
      " support eligible international research students."
    ]
  },
  {
    "label": "Alberta Innovates Graduate Student Scholarships",
    "text": [
      "For 2026–27, eligible awards in selected research areas may provide $26,000 annually for master’s students or $31,000 for doctoral students, subject to award conditions."
    ]
  }
];

export const fundingText: Rich[] = [
  [
    "Funding opportunities vary by degree level, research area, institution, academic merit and immigration status. International students should distinguish a competitive scholarship from a guaranteed funding commitment. Scholarships, fellowships, research assistantships and teaching assistantships may cover different portions of tuition and living expenses."
  ],
  [
    "An entrance scholarship supports newly admitted students, a fellowship provides academic or research funding, and an assistantship compensates students for teaching or research duties. Carefully compare funding duration, renewal requirements, tuition deductions, and whether employment income is included in the stated package."
  ]
];

export const provincesIntroText: Rich[] = [
  [
    "The following institutions are selected for their academic reputation, research strengths and educational opportunities. Up to five universities are featured in each province; provinces with fewer universities are presented accordingly. These provincial selections are not official rankings. The listed fields are representative programs to explore, not verified enrollment rankings. Degree availability, funding and international admission requirements must be confirmed for the specific program."
  ]
];

export const planText: Rich[] = [
  [
    "Selecting the right university requires more than comparing global rankings. Students should evaluate the academic content of each program, faculty expertise, graduate supervision, financial support, professional licensing requirements and post-graduation employment opportunities. A smaller institution with appropriate research supervision and reliable funding may be a better choice than a higher-ranked university."
  ],
  [
    "CanEdu Pathway helps international students make informed decisions about their province, institution and study program, with consideration of their academic background, financial circumstances and long-term career objectives. Through our legal team at ",
    [
      "A&M Canadian Immigration Law Corporation",
      "https://amcaim.ca/"
    ],
    ", students can receive individualized immigration guidance from the study permit stage through potential future work permit and permanent residence opportunities."
  ],
  [
    "Compare your admission and funding offers carefully, confirm requirements with the relevant institution and plan your immigration application in advance. Admission, funding, work permit eligibility and permanent residence are separate decisions, each subject to applicable requirements."
  ],
  [
    "Speak to a CanEdu advisor to plan your studies in Canada."
  ]
];

/** Intake, academic term, key considerations */
export const intakes: [string, string, string][] = [
  [
    "Fall",
    "September–December",
    "Main entry period, typically offering the broadest range of programs and funding opportunities."
  ],
  [
    "Winter",
    "January–April",
    "An alternative entry period for selected programs, with fewer available options."
  ],
  [
    "Summer",
    "May–August",
    "Often used for courses, research and co-operative education; fewer programs begin during this term."
  ]
];

/** Canadian rank, university, province, QS world rank (2027) */
export const topTen: [string, string, string, string][] = [
  [
    "1",
    "McGill University",
    "Quebec",
    "30"
  ],
  [
    "2",
    "University of Toronto",
    "Ontario",
    "32"
  ],
  [
    "3",
    "University of British Columbia",
    "British Columbia",
    "=45"
  ],
  [
    "4",
    "University of Alberta",
    "Alberta",
    "96"
  ],
  [
    "5",
    "University of Waterloo",
    "Ontario",
    "=113"
  ],
  [
    "6",
    "Western University",
    "Ontario",
    "=142"
  ],
  [
    "7",
    "Université de Montréal",
    "Quebec",
    "=162"
  ],
  [
    "8",
    "McMaster University",
    "Ontario",
    "=174"
  ],
  [
    "9",
    "Queen’s University",
    "Ontario",
    "=179"
  ],
  [
    "10",
    "University of Ottawa",
    "Ontario",
    "=228"
  ]
];

export const provinces: Province[] = [
  {
    "id": "ontario",
    "name": "Ontario",
    "intro": [
      [
        "Ontario is one of Canada’s leading destinations for international students, offering a wide range of internationally recognized universities, research-intensive institutions and professional degree programs. The province provides extensive academic opportunities across business and management, computer science, artificial intelligence, engineering, health sciences, finance, law and public policy."
      ],
      [
        "Home to major economic and technological centres such as Toronto, Ottawa, Waterloo, Hamilton and London, Ontario offers students opportunities to connect with leading employers, research organizations, healthcare institutions and multinational companies. Many universities offer co-operative education, internships, industry-based research and practical learning opportunities that allow students to develop professional skills and gain relevant Canadian work experience."
      ],
      [
        "Ontario is also an attractive destination for students pursuing master’s and doctoral degrees, with universities offering competitive graduate scholarships, research fellowships, teaching assistantships and research assistantships. International students should carefully compare tuition fees, living expenses, available funding, post-graduation work permit (PGWP) eligibility and provincial employment opportunities when selecting a university and study program that aligns with their academic, professional and long-term immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "university-of-toronto",
        "name": "University of Toronto",
        "about": [
          "A research-intensive university with a distinguished history that includes the discovery of insulin. Its academic strengths include computer science, engineering, medicine, public health and the Rotman School of Management."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in computer science, engineering, commerce, economics and statistics; professional and graduate programs in health and management."
        ],
        "funding": [
          "The competitive ",
          [
            "Lester B. Pearson International Scholarship",
            "https://future.utoronto.ca/pearson-scholarships"
          ],
          " covers tuition, books, incidental fees and full residence support for four years and requires a school nomination. Eligible doctoral students may receive funding under applicable university or faculty policies; the university announced a minimum annual doctoral funding package of $40,000 effective fall 2025 for eligible funded cohorts."
        ]
      },
      {
        "id": "university-of-waterloo",
        "name": "University of Waterloo",
        "about": [
          "Recognized for co-operative education, mathematics, computing, engineering and quantum research. Co-op integrates academic learning with practical work experience; placements are competitive."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in computer science, mathematics, software engineering, electrical engineering and data science."
        ],
        "funding": [
          "Eligible new international undergraduates may receive a ",
          [
            "$10,000 entrance scholarship",
            "https://uwaterloo.ca/future-students/financing/international-scholarships"
          ],
          ". Faculty of Arts PhD funding is at least $29,145 annually for eligible students for four years; funding differs by faculty and program."
        ]
      },
      {
        "id": "mcmaster-university",
        "name": "McMaster University",
        "about": [
          "Known for problem-based medical education and health research, with strengths in engineering, materials science and business."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, life sciences, computer science, business and health-related disciplines."
        ],
        "funding": [
          "Entrance awards, graduate scholarships and assistantships are available. Eligible PhD students receive a minimum annual stipend of $17,500 plus full-time tuition under the university’s funding policy."
        ]
      },
      {
        "id": "western-university",
        "name": "Western University",
        "about": [
          "Known for the Ivey Business School, neuroscience, engineering and health sciences, alongside a broad campus community."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in business, computer science, engineering, social sciences and health-related fields."
        ],
        "funding": [
          "Entrance awards and departmental graduate funding are available. For example, Western’s History department lists an annual PhD funding package of at least $23,487 for eligible students beginning in September 2026. Packages vary by department."
        ]
      },
      {
        "id": "university-of-ottawa",
        "name": "University of Ottawa",
        "about": [
          "A bilingual university in Canada’s capital, with strengths in law, public affairs, health sciences and engineering."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, computer science, management, public administration and health sciences. Check the language of instruction."
        ],
        "funding": [
          "Admission scholarships, graduate assistantships and competitive national doctoral awards are available to eligible students."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "quebec",
    "name": "Quebec",
    "intro": [
      [
        "Quebec is one of Canada’s leading destinations for higher education, offering internationally recognized universities, advanced research facilities and a wide range of undergraduate and graduate programs in both French and English. The province is particularly recognized for its academic and research strengths in artificial intelligence, computer science, aerospace engineering, biotechnology, medicine, business, environmental sciences and applied research."
      ],
      [
        "Major academic and economic centres such as Montréal, Québec City and Sherbrooke provide students with opportunities to connect with leading research institutions, technology companies, multinational organizations and healthcare facilities. Many universities offer co-operative education, internships and industry-related research opportunities, allowing students to develop practical skills and gain valuable professional experience."
      ],
      [
        "Quebec also provides competitive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate scholarships, research fellowships, tuition fee exemptions, teaching assistantships and research assistantships."
      ],
      [
        "As French is Quebec’s official language, international students should carefully consider the language of instruction, admission requirements and language proficiency expectations of their chosen university. Developing French language skills can also improve employment prospects, community integration and potential immigration opportunities. Students should consider these factors alongside tuition fees, living expenses, post-graduation work permit (PGWP) eligibility and Quebec’s distinct immigration requirements when planning their education and long-term future in Canada."
      ]
    ],
    "universities": [
      {
        "id": "mcgill-university",
        "name": "McGill University",
        "about": [
          "Ranked first in Canada in the 2027 QS rankings, with strengths in medicine, neuroscience, law, engineering and management."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, computer science, management, life sciences and research-oriented health disciplines."
        ],
        "funding": [
          "Entrance awards are available to undergraduates. Competitive ",
          [
            "Tomlinson Doctoral Fellowships",
            "https://www.mcgill.ca/gps/tomlinson"
          ],
          " offer up to $35,000 annually for up to three years. The Faculty of Engineering’s doctoral funding policy provides eligible new PhD students with tuition support and at least $20,000 annually for four years under its current policy."
        ]
      },
      {
        "id": "universite-de-montreal",
        "name": "Université de Montréal",
        "about": [
          "A French-language research university with strengths in artificial intelligence, including academic connections to Mila, as well as medicine, law and psychology."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in computing, artificial intelligence, psychology and health sciences; related management programs may be offered through affiliated institutions."
        ],
        "funding": [
          "Eligible international students may receive tuition exemption scholarships, and merit-based graduate awards are available."
        ]
      },
      {
        "id": "concordia-university",
        "name": "Concordia University",
        "about": [
          "An English-language university in Montréal recognized for applied education, engineering, computer science, the John Molson School of Business and fine arts."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in software engineering, computing, engineering, business and creative disciplines."
        ],
        "funding": [
          "International tuition awards, doctoral fellowships, graduate entrance awards and donor-funded scholarships are available to eligible students."
        ]
      },
      {
        "id": "universite-laval",
        "name": "Université Laval",
        "about": [
          "A French-language university with a long academic history, recognized for research in forestry, health sciences, engineering and business."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, business, forestry and environmental sciences."
        ],
        "funding": [
          "Eligible international doctoral students may benefit from tuition exemptions that reduce fees to the Quebec rate. Admission scholarships and research awards depend on eligibility."
        ]
      },
      {
        "id": "universite-de-sherbrooke",
        "name": "Université de Sherbrooke",
        "about": [
          "Recognized for co-operative education and applied research, especially in engineering, health sciences and environmental disciplines."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, management and sciences."
        ],
        "funding": [
          "University scholarships, research funding and supervisor-supported opportunities may be available."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "british-columbia",
    "name": "British Columbia",
    "intro": [
      [
        "British Columbia is a prominent destination for international students, offering internationally recognized universities, advanced research facilities and a diverse range of undergraduate and graduate programs. The province is particularly recognized for its academic and research strengths in computer science, artificial intelligence, engineering, biotechnology, environmental sciences, forestry, healthcare, business and sustainable development."
      ],
      [
        "Major academic and economic centres such as Vancouver, Victoria, Burnaby and Kelowna provide students with opportunities to connect with technology companies, healthcare institutions, international businesses and research organizations. Many universities offer co-operative education, internships, industry partnerships and applied research opportunities, enabling students to develop professional skills and gain relevant Canadian work experience."
      ],
      [
        "British Columbia also offers competitive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate scholarships, doctoral fellowships, entrance awards, teaching assistantships and research assistantships."
      ],
      [
        "International students should carefully consider tuition fees, accommodation and general living expenses, particularly in Vancouver and other major urban centres, where housing costs can be relatively high. When selecting a university, students should also assess regional employment opportunities, provincial labour market needs, post-graduation work permit (PGWP) eligibility and potential pathways to permanent residence to ensure their educational choices support their long-term career and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "university-of-british-columbia",
        "name": "University of British Columbia",
        "about": [
          "A globally recognized research university with strengths in computing, forestry, medicine, engineering and the Sauder School of Business."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in computer science, commerce, engineering, data science and related disciplines."
        ],
        "funding": [
          "The ",
          [
            "International Major Entrance Scholarship",
            "https://you.ubc.ca/financial-planning/scholarships-awards-international-students/international-entrance-scholarships"
          ],
          " provides eligible undergraduates with competitive awards of $10,000–$25,000 annually for 2027–28, renewable subject to conditions. At UBC Vancouver, the minimum PhD funding policy provides eligible students at least $40,000 annually for their first four years, effective September 2026."
        ]
      },
      {
        "id": "simon-fraser-university",
        "name": "Simon Fraser University",
        "about": [
          "Known for research in technology and society and opportunities for co-operative education. Key strengths include computing science, business, communication and criminology."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in computing, business, engineering and social sciences."
        ],
        "funding": [
          "Graduate Fellowships, entrance awards and departmental funding are available, with amounts and conditions varying by program."
        ]
      },
      {
        "id": "university-of-victoria",
        "name": "University of Victoria",
        "about": [
          "Recognized for ocean and climate research, with strengths in earth and ocean sciences, law, public administration and engineering."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in business, computer science, engineering and environmental or marine sciences."
        ],
        "funding": [
          "Graduate fellowships, entrance awards and teaching and research assistantships may be available."
        ]
      },
      {
        "id": "university-of-northern-british-columbia",
        "name": "University of Northern British Columbia",
        "about": [
          "A university with an emphasis on northern communities, natural resources, environmental science and health research."
        ],
        "programs": [
          "Bachelor’s, master’s and selected doctoral options in environmental studies, business, computer science and related fields."
        ],
        "funding": [
          "Graduate entrance scholarships, research grants and other awards may support eligible students."
        ]
      },
      {
        "id": "trinity-western-university",
        "name": "Trinity Western University",
        "about": [
          "A private Christian university with strengths in nursing, education, leadership and business."
        ],
        "programs": [
          "Bachelor’s and master’s options in business, leadership, nursing and related areas, with selected doctoral programs. Confirm the specific campus and delivery format."
        ],
        "funding": [
          "Entrance and program-specific awards are available. As a private institution, students should not assume that the public graduate-program PAL/TAL exemption or PGWP eligibility applies."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "alberta",
    "name": "Alberta",
    "intro": [
      [
        "Alberta is a leading destination for international students, offering internationally recognized research universities and a wide range of undergraduate and graduate programs. The province is particularly recognized for its academic and research strengths in petroleum engineering, renewable energy, artificial intelligence, computer science, agriculture, environmental sciences, healthcare, business and biotechnology."
      ],
      [
        "Major academic and economic centres such as Edmonton, Calgary and Lethbridge offer students opportunities to connect with leading employers, energy companies, technology firms, healthcare institutions and research organizations. Many universities provide co-operative education, internships, industry partnerships and applied research opportunities, enabling students to develop professional skills and gain relevant Canadian work experience."
      ],
      [
        "Alberta also offers attractive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate entrance scholarships, doctoral funding packages, research fellowships, teaching assistantships and research assistantships. Provincial research funding initiatives, such as Alberta Innovates, provide additional financial support for eligible graduate students in selected research areas."
      ],
      [
        "International students should consider Alberta’s educational costs, living expenses, regional employment opportunities and evolving labour market needs when selecting a university and study program. Particular attention should be given to post-graduation work permit (PGWP) eligibility, professional licensing requirements and potential pathways to permanent residence to ensure their educational choices support their long-term career and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "university-of-alberta",
        "name": "University of Alberta",
        "about": [
          "A research-intensive university recognized for artificial intelligence, energy research, computing, engineering, nursing and rehabilitation sciences."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in computing science, petroleum, chemical and mechanical engineering, and business."
        ],
        "funding": [
          "Eligible PhD students receive at least $100,000 over their first four years, with at least $25,000 in year one. The competitive ",
          [
            "Graduate Entrance Scholarship",
            "https://www.ualberta.ca/en/graduate-studies/fees-funding/scholarships-awards/entrance-scholarship.html"
          ],
          " provides $17,500 for master’s and $21,000 for doctoral recipients, with additional eligible international fee support."
        ]
      },
      {
        "id": "university-of-calgary",
        "name": "University of Calgary",
        "about": [
          "Known for energy research, industry relationships, engineering, Haskayne School of Business, kinesiology and veterinary medicine."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in engineering, business, computer science and science-related fields."
        ],
        "funding": [
          "Graduate entrance awards, departmental funding and eligible Alberta Innovates awards can support research-focused students."
        ]
      },
      {
        "id": "university-of-lethbridge",
        "name": "University of Lethbridge",
        "about": [
          "Recognized for neuroscience, scientific research and management education."
        ],
        "programs": [
          "Bachelor’s, master’s and selected doctoral programs in sciences, computer science, management and related research areas."
        ],
        "funding": [
          "Graduate assistantships, entrance awards and university scholarships are available depending on the program."
        ]
      },
      {
        "id": "mount-royal-university",
        "name": "Mount Royal University",
        "about": [
          "A public, primarily undergraduate university in Calgary with an emphasis on applied learning and professional preparation, particularly in business, health, computing and community studies."
        ],
        "programs": [
          [
            "Bachelor’s programs",
            "https://www.mtroyal.ca/ProgramsCourses/ProgramsOffered/"
          ],
          " include nursing, computer science, business administration, biology, education and communication. The university’s principal focus is undergraduate education; students seeking master’s or doctoral research should compare other institutions."
        ],
        "funding": [
          "Eligible students may apply for entrance scholarships, continuing student awards and program-specific financial assistance. Award conditions differ, so international applicants should consult the ",
          [
            "official scholarship and award database",
            "https://www.mtroyal.ca/Admission/FinancingYourEducation/ScholarshipsBursaries/list-of-awards.htm"
          ],
          "."
        ]
      },
      {
        "id": "macewan-university",
        "name": "MacEwan University",
        "about": [
          "A public undergraduate university in Edmonton known for student-centred education, business, nursing, arts, sciences and professional programs."
        ],
        "programs": [
          "Bachelor of Commerce, Bachelor of Science in Nursing, Bachelor of Science and other undergraduate degrees. The ",
          [
            "commerce program",
            "https://www.macewan.ca/academics/programs/bachelor-of-commerce/academics/degree/index.html"
          ],
          " offers co-operative education options within its majors. Graduate degree opportunities are not its primary focus."
        ],
        "funding": [
          [
            "International entrance scholarships",
            "https://www.macewan.ca/apply-enrol/fees-finances/scholarships-awards-bursaries/entrance-scholarships/"
          ],
          " are available to eligible degree applicants based on admission performance and other criteria. Continuing students may also qualify for university awards and bursaries."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "manitoba",
    "name": "Manitoba",
    "intro": [
      [
        "Manitoba is an attractive destination for international students, offering recognized universities, research-intensive academic programs and relatively affordable educational and living costs compared to several other Canadian provinces. The province is particularly recognized for its academic and research strengths in agriculture, food sciences, engineering, healthcare, infectious diseases, biotechnology, computer science, business and environmental sciences."
      ],
      [
        "Major academic and economic centres such as Winnipeg and Brandon provide students with opportunities to connect with research institutions, healthcare organizations, agricultural businesses, manufacturing companies and technology firms. Universities offer co-operative education, internships, practical training and applied research opportunities, allowing students to develop professional skills and gain relevant Canadian work experience."
      ],
      [
        "Manitoba also offers competitive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate fellowships, entrance scholarships, teaching assistantships and research assistantships. The University of Manitoba, in particular, provides graduate funding opportunities across a wide range of academic and research disciplines."
      ],
      [
        "Manitoba is also worth considering for international students interested in pursuing permanent residence after graduation. The province has immigration opportunities specifically designed for eligible international graduates who meet its labour market needs. Students should therefore carefully consider regional employment opportunities, in-demand occupations, post-graduation work permit (PGWP) eligibility and provincial immigration requirements when selecting a study program that supports their long-term career and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "university-of-manitoba",
        "name": "University of Manitoba",
        "about": [
          "A research-intensive university with strengths in agriculture, infectious diseases, immunology, engineering and the Asper School of Business."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, computer science, agriculture, business and health-related disciplines."
        ],
        "funding": [
          "The competitive University of Manitoba Graduate Fellowship (UMGF) provides $20,000 per year for eligible master’s students for up to two years and $25,000 per year for eligible PhD students for up to four years. Departmental nomination and other conditions apply."
        ]
      },
      {
        "id": "university-of-winnipeg",
        "name": "University of Winnipeg",
        "about": [
          "A public university in downtown Winnipeg offering undergraduate education and specialized graduate research programs in science, humanities, social sciences and technology."
        ],
        "programs": [
          "Bachelor’s programs in business, computer science, biology, education and humanities. Graduate opportunities include the ",
          [
            "Master of Science in Applied Computer Science and Society",
            "https://acs.uwinnipeg.ca/graduate"
          ],
          ", along with selected master’s programs in other disciplines; doctoral pathways are not a broad independent offering."
        ],
        "funding": [
          "The University of Winnipeg Graduate Studies Scholarship (UWGSS) provides $15,000 for one year of full-time study to selected graduate students nominated by their department. Program awards, supervisor funding and assistantships may also be available. See ",
          [
            "Graduate Studies funding",
            "https://www.uwinnipeg.ca/graduate-studies/funding"
          ],
          "."
        ]
      },
      {
        "id": "brandon-university",
        "name": "Brandon University",
        "about": [
          "A public university in Brandon with strengths in music, education, liberal arts, science, rural development and health-related disciplines."
        ],
        "programs": [
          "Bachelor’s programs in arts, science, education, music and nursing. ",
          [
            "Graduate programs",
            "https://www.brandonu.ca/graduate-studies/programs/"
          ],
          " include the Master of Education, Master of Music and Master of Arts in Rural Development. International admission availability varies by program."
        ],
        "funding": [
          "Competitive ",
          [
            "graduate scholarships",
            "https://www.brandonu.ca/scholarships/graduate-students/graduate-scholarships/"
          ],
          " include automatically considered awards and those requiring separate applications. Research awards may also be available; several need-based awards are restricted to Canadian citizens and permanent residents."
        ]
      },
      {
        "id": "universite-de-saint-boniface",
        "name": "Université de Saint-Boniface",
        "about": [
          "A French-language university in Winnipeg with strengths in education, nursing, social work, translation, business and sciences. It is a particularly relevant option for students wishing to pursue higher education in French."
        ],
        "programs": [
          "Bachelor’s programs in arts, sciences, business administration, education, nursing and social work. Its ",
          [
            "Master of Education",
            "https://ustboniface.ca/programmes/maitrise-en-education"
          ],
          " is offered in partnership with the University of Manitoba. Applicants should confirm the language and experience requirements."
        ],
        "funding": [
          "The university offers merit-based awards and financial assistance, including selected awards for international students. See the ",
          [
            "official scholarships and awards directory",
            "https://ustboniface.ca/bourses-prix-et-prets"
          ],
          " for eligibility and application procedures."
        ]
      },
      {
        "id": "canadian-mennonite-university",
        "name": "Canadian Mennonite University",
        "about": [
          "A private Christian university located in Winnipeg, offering a personal academic setting with strengths in peace and conflict studies, theology, business and liberal arts."
        ],
        "programs": [
          "Bachelor’s options in arts, business, sciences and related fields. ",
          [
            "Graduate programs",
            "https://www.cmu.ca/graduate-studies/"
          ],
          " include the Collaborative MBA, Master of Divinity and selected master’s degrees in theology and ministry. International MBA students entering Canada on a study permit must select the residential stream."
        ],
        "funding": [
          "Selected ",
          [
            "graduate scholarships and bursaries",
            "https://www.cmu.ca/graduate-studies/financial"
          ],
          " are open to eligible students. International applicants should verify the award criteria, delivery format and PGWP eligibility through ",
          [
            "IRCC’s DLI list",
            "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
          ],
          "; the public graduate-program PAL/TAL exemption does not automatically apply."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "saskatchewan",
    "name": "Saskatchewan",
    "intro": [
      [
        "Saskatchewan offers opportunities for study and research in agriculture, natural resources, engineering and public services."
      ]
    ],
    "universities": [
      {
        "id": "university-of-saskatchewan",
        "name": "University of Saskatchewan",
        "about": [
          "Home to the Canadian Light Source research facility and recognized for agricultural, veterinary, water science, engineering and vaccine research."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in agriculture, engineering, computer science, public health and related sciences."
        ],
        "funding": [
          "Graduate scholarships and departmental research funding are available. Selected competitive awards require first-class academic standing; consult each award’s specific eligibility criteria."
        ]
      },
      {
        "id": "university-of-regina",
        "name": "University of Regina",
        "about": [
          "Known for career-focused education and strengths in engineering, social work, public policy and psychology."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, computer science, business, psychology and related social sciences."
        ],
        "funding": [
          "Graduate scholarships, teaching and research assistantships and entrance awards may be available."
        ]
      },
      {
        "id": "first-nations-university-of-canada",
        "name": "First Nations University of Canada",
        "about": [
          "A university federated with the University of Regina, specializing in Indigenous knowledge, languages, education and community development. It serves Indigenous and non-Indigenous students through campuses in Saskatchewan."
        ],
        "programs": [
          "Undergraduate study in Indigenous studies, Indigenous education and related disciplines. ",
          [
            "Graduate programs",
            "https://www.fnuniv.ca/admissions/graduate-programs/"
          ],
          " in partnership with the University of Regina include the Master of Indigenous Education, Master of Indigenous Language Education and Master of Indigenous Social Work. Confirm delivery format and international admission eligibility."
        ],
        "funding": [
          [
            "Scholarships, awards and bursaries",
            "https://www.fnuniv.ca/university-services/student-success-services-elder-services/scholarships-awards-and-bursaries/"
          ],
          " are administered through its awards platform. Many awards have specific Indigenous identity or other eligibility requirements; international applicants should also consult the University of Regina for graduate funding."
        ]
      }
    ],
    "outro": [
      [
        "Saskatchewan has two independent public universities and the First Nations University of Canada, which is federated with the University of Regina. Its other federated colleges are not listed as separate universities here. See the ",
        [
          "provincial post-secondary institution directory",
          "https://www.saskatchewan.ca/residents/education-and-learning/universities-colleges-and-schools/post-secondary-institutions"
        ],
        "."
      ]
    ]
  },
  {
    "id": "nova-scotia",
    "name": "Nova Scotia",
    "intro": [
      [
        "Nova Scotia is an attractive destination for international students, offering well-established universities, research-intensive institutions and a diverse range of undergraduate and graduate programs. The province is particularly recognized for its academic and research strengths in marine sciences, ocean technology, environmental sciences, engineering, healthcare, computer science, business and renewable energy."
      ],
      [
        "Major academic centres such as Halifax, Sydney, Wolfville and Antigonish provide students with opportunities to connect with research organizations, healthcare institutions, technology companies and businesses operating across Atlantic Canada. Many universities offer co-operative education, internships, experiential learning and industry-based research opportunities, enabling students to develop professional skills and gain relevant Canadian work experience."
      ],
      [
        "Nova Scotia also offers competitive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate scholarships, research fellowships, entrance awards, teaching assistantships and research assistantships. Universities such as Dalhousie University provide extensive research opportunities and competitive financial support across various academic disciplines."
      ],
      [
        "For international students considering permanent residence after graduation, Nova Scotia offers immigration opportunities that support the province’s economic development and workforce needs. Students should carefully consider regional employment prospects, labour market demand, tuition fees, living expenses, post-graduation work permit (PGWP) eligibility and provincial immigration requirements when selecting a university and study program that aligns with their long-term career and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "dalhousie-university",
        "name": "Dalhousie University",
        "about": [
          "Recognized for research in oceanography, computing, health sciences and law."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in computer science, engineering, business, marine sciences and related disciplines."
        ],
        "funding": [
          "Competitive ",
          [
            "Killam Predoctoral Scholarships",
            "https://www.dal.ca/faculty/gradstudies/finance-your-studies/scholarships-bursaries/killam-master-doctoral.html"
          ],
          " may provide doctoral students with up to $42,000 per year for up to three years. The one-year Master’s Research Scholarship offers $20,000 for eligible thesis-based students."
        ]
      },
      {
        "id": "saint-marys-university",
        "name": "Saint Mary’s University",
        "about": [
          "Known for business education, applied science, criminology and astronomy, with an international academic community."
        ],
        "programs": [
          "Bachelor’s, master’s and selected doctoral options in business, finance, computing and sciences."
        ],
        "funding": [
          "Entrance scholarships and research assistantships may be available to eligible students."
        ]
      },
      {
        "id": "acadia-university",
        "name": "Acadia University",
        "about": [
          "A primarily undergraduate public university in Wolfville, recognized for its small academic community, liberal arts, science, business and environmental research."
        ],
        "programs": [
          "Bachelor’s programs in business, biology, computer science, psychology and environmental science. Selected master’s degrees in arts, sciences and professional disciplines provide opportunities for supervised research."
        ],
        "funding": [
          [
            "Acadia Graduate Scholarships and Graduate Teaching Assistantships",
            "https://www2.acadiau.ca/files/files/Files%20~%20Graduate%20Studies/UniversitySupport.pdf"
          ],
          " support eligible students in selected programs; research assistantship funding may also be available. Funding is program-dependent and should be confirmed in the admission offer."
        ]
      },
      {
        "id": "st-francis-xavier-university",
        "name": "St. Francis Xavier University",
        "about": [
          "A public university in Antigonish, recognized for undergraduate teaching, business, health sciences, education and research opportunities."
        ],
        "programs": [
          "Bachelor’s programs in business administration, nursing, science and arts. ",
          [
            "Graduate programs",
            "https://www.stfx.ca/programs-courses/graduate-studies"
          ],
          " include applied computer science, biology, chemistry, education, health equity and the interuniversity PhD in Educational Studies."
        ],
        "funding": [
          "Eligible Canadian and international thesis-based students may compete for ",
          [
            "Nova Scotia Graduate Scholarships",
            "https://www.stfx.ca/sites/default/files/documents/Research-%20Nova%20Scotia%20Graduate%20Scholarships%20-%20Overview%20-%20nn%20edits.pdf"
          ],
          " in priority research areas, valued at up to $10,000 annually for two years at the master’s level and $15,000 annually for four years at the doctoral level, subject to available funding and nomination."
        ]
      },
      {
        "id": "cape-breton-university",
        "name": "Cape Breton University",
        "about": [
          "A public university in Sydney with strengths in applied learning, community development, management, technology and health."
        ],
        "programs": [
          "Bachelor’s options in business, sciences and related areas. ",
          [
            "Graduate programs",
            "https://www.cbu.ca/graduate-studies/"
          ],
          " include the MBA in Community Economic Development, Master of Artificial Intelligence and Business Analytics and Master of Digital Marketing. Confirm whether the intended graduate program is delivered in person, online or in a blended format."
        ],
        "funding": [
          [
            "Entrance scholarships and bursaries",
            "https://www.cbu.ca/future-students/scholarships-bursaries/"
          ],
          " are available to eligible Canadian and international students. Graduate applicants should separately enquire about program-specific awards and supervisor-supported research funding; undergraduate awards do not automatically extend to graduate study."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "new-brunswick",
    "name": "New Brunswick",
    "intro": [
      [
        "New Brunswick is an attractive destination for international students, offering well-established universities, research facilities and undergraduate and graduate programs in both English and French. As Canada’s only officially bilingual province, New Brunswick provides students with diverse educational and professional opportunities. The province is particularly recognized for its academic and research strengths in forestry, engineering, cybersecurity, computer science, information technology, environmental sciences, healthcare, business and management."
      ],
      [
        "Major academic and economic centres such as Fredericton, Moncton and Saint John provide students with opportunities to connect with technology companies, research organizations, healthcare institutions and businesses across various industries. Universities offer co-operative education, internships, applied research and industry partnerships, enabling students to develop practical skills and gain relevant Canadian work experience."
      ],
      [
        "New Brunswick also offers competitive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate scholarships, research fellowships, entrance awards, teaching assistantships and research assistantships. Universities such as the University of New Brunswick and Université de Moncton provide research and funding opportunities across a range of academic disciplines."
      ],
      [
        "With relatively affordable living costs compared to several major Canadian urban centres, New Brunswick can be an appealing option for students seeking to balance educational quality with financial considerations. International students interested in permanent residence after graduation should also consider the province’s labour market needs, bilingual employment opportunities, post-graduation work permit (PGWP) eligibility and provincial immigration requirements when selecting a university and study program that supports their long-term career and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "university-of-new-brunswick",
        "name": "University of New Brunswick",
        "about": [
          "One of Canada’s oldest universities, with academic strengths in engineering, forestry and computer science."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral study in engineering, computer science, business and related research disciplines."
        ],
        "funding": [
          "Graduate entrance awards, assistantships and supervisor-supported research funding may be available."
        ]
      },
      {
        "id": "universite-de-moncton",
        "name": "Université de Moncton",
        "about": [
          "A French-language university with strengths in law, business, education and environmental science."
        ],
        "programs": [
          "Bachelor’s, master’s and selected doctoral options, including business, computing, education and science-related disciplines."
        ],
        "funding": [
          "University scholarships and research funding are available to eligible students, subject to program and award conditions."
        ]
      },
      {
        "id": "mount-allison-university",
        "name": "Mount Allison University",
        "about": [
          "A public university in Sackville recognized for undergraduate arts, science, commerce, music and individualized academic support."
        ],
        "programs": [
          "Bachelor’s programs in arts, science, commerce, fine arts and music. ",
          [
            "Graduate study",
            "https://mta.ca/current-students/graduate-studies/graduate-studies-application"
          ],
          " includes research-based Master of Science degrees in biology and chemistry, with other science disciplines considered on a case-by-case basis."
        ],
        "funding": [
          [
            "Greenidge Graduate Fellowships",
            "https://mta.ca/current-students/graduate-studies/financial-support-graduate-students"
          ],
          " are valued at $10,000 for one year for selected incoming full-time Canadian and international MSc students in biology or chemistry. A portion contributes to the guaranteed supervisor’s stipend, with the remainder added to the stipend."
        ]
      },
      {
        "id": "st-thomas-university",
        "name": "St. Thomas University",
        "about": [
          "A public university in Fredericton specializing in liberal arts, social sciences, humanities, social work and education."
        ],
        "programs": [
          "Bachelor’s study in criminology, psychology, political science, social work and other arts disciplines. The ",
          [
            "Master of Social Work",
            "https://www.stu.ca/academics/master-of-social-work/master-of-social-work.php"
          ],
          " offers professional graduate training with admission pathways depending on prior qualifications."
        ],
        "funding": [
          [
            "Entrance scholarships",
            "https://www.stu.ca/scholarships/incoming-students/"
          ],
          " recognize academic achievement, leadership and community involvement. Students pursuing graduate study should confirm program-specific funding directly with the university, as many entrance awards relate to undergraduate study."
        ]
      },
      {
        "id": "crandall-university",
        "name": "Crandall University",
        "about": [
          "A private Christian university in Moncton offering undergraduate and selected professional graduate education, with strengths in business, education and liberal arts."
        ],
        "programs": [
          "Bachelor’s degrees in business administration, arts and education, and selected graduate business programs, including the ",
          [
            "Master of Management",
            "https://www.crandallu.ca/program/gsm/master-of-management/"
          ],
          ". Confirm specific campus and delivery format."
        ],
        "funding": [
          "The ",
          [
            "Dr. Dannie Brown Business Scholarship and Crandall Graduate Student Society Scholarship",
            "https://www.crandallu.ca/money-matters/scholarships/"
          ],
          " are examples of awards that may support eligible graduate business students; preferences and academic or financial criteria apply. As a private institution, its students must confirm specific PGWP eligibility and applicable PAL/TAL requirements through ",
          [
            "IRCC’s DLI list",
            "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html"
          ],
          "."
        ]
      }
    ],
    "outro": []
  },
  {
    "id": "newfoundland-and-labrador",
    "name": "Newfoundland and Labrador",
    "intro": [
      [
        "Newfoundland and Labrador is an attractive destination for international students, offering quality higher education, specialized research facilities and a range of undergraduate and graduate programs. The province is particularly recognized for its academic and research strengths in marine sciences, ocean technology, ocean engineering, fisheries and aquaculture, offshore energy, earth sciences, healthcare, computer science and environmental sustainability."
      ],
      [
        "Major academic and economic centres such as St. John’s and Corner Brook provide students with opportunities to connect with research organizations, marine industries, energy companies, healthcare institutions and technology businesses. Memorial University of Newfoundland is particularly recognized for its research in ocean sciences, engineering and natural resources, offering students opportunities for practical learning, industry collaboration and professional development."
      ],
      [
        "The province also offers competitive funding opportunities for international students pursuing master’s and doctoral degrees, including graduate fellowships, entrance scholarships, research grants, teaching assistantships and research assistantships. Relatively affordable tuition and living expenses compared to several larger Canadian urban centres can make Newfoundland and Labrador an appealing option for students seeking quality education within their financial means."
      ],
      [
        "Newfoundland and Labrador’s ageing population and regional workforce needs highlight the importance of attracting and retaining skilled international graduates. Students interested in pursuing permanent residence after graduation should carefully consider provincial labour market needs, employment opportunities, post-graduation work permit (PGWP) eligibility and provincial immigration requirements when selecting a university and study program that aligns with their long-term career and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "memorial-university-of-newfoundland",
        "name": "Memorial University of Newfoundland",
        "about": [
          "Recognized for ocean and marine studies, ocean engineering, earth sciences, medicine and folklore research."
        ],
        "programs": [
          "Bachelor’s, master’s and doctoral options in engineering, computer science, business, earth sciences and marine-related disciplines."
        ],
        "funding": [
          "Graduate fellowships, assistantships and research funding may be available based on program and supervisor support."
        ]
      }
    ],
    "outro": [
      [
        "Memorial University is the province’s only university, according to the ",
        [
          "Government of Newfoundland and Labrador",
          "https://www.gov.nl.ca/education/post-secondary-education/public-institutions/mun/"
        ],
        ". Its Grenfell Campus and Fisheries and Marine Institute provide additional study options within Memorial University, not independent universities."
      ]
    ]
  },
  {
    "id": "prince-edward-island",
    "name": "Prince Edward Island",
    "intro": [
      [
        "Prince Edward Island (PEI) offers international students a supportive academic environment, quality higher education and specialized research opportunities. The province is particularly recognized for its academic strengths in veterinary medicine, agriculture, bioscience, biotechnology, environmental sciences, sustainable development, business, nursing and healthcare."
      ],
      [
        "Charlottetown, the province’s capital and principal academic centre, provides students with opportunities to connect with research institutions, healthcare organizations, agricultural businesses and companies operating within the province’s growing bioscience and technology sectors. The University of Prince Edward Island (UPEI), home to the Atlantic Veterinary College, is particularly recognized for its research in animal health, veterinary medicine and life sciences."
      ],
      [
        "Prince Edward Island also offers funding opportunities for international students pursuing undergraduate, master’s and doctoral degrees, including entrance scholarships, graduate awards, research grants, teaching assistantships and research assistantships. Smaller class sizes and opportunities to work closely with academic supervisors can provide students with a more personalized learning and research experience."
      ],
      [
        "For international students interested in pursuing permanent residence after graduation, Prince Edward Island’s workforce needs in healthcare, agriculture, bioscience, construction and other key industries are important considerations. Students should carefully assess tuition fees, housing availability, regional employment opportunities, post-graduation work permit (PGWP) eligibility and provincial immigration requirements when selecting a study program that supports their long-term academic, professional and immigration goals."
      ]
    ],
    "universities": [
      {
        "id": "university-of-prince-edward-island",
        "name": "University of Prince Edward Island",
        "about": [
          "Home to the Atlantic Veterinary College, with academic strengths in veterinary medicine, sciences, nursing and business."
        ],
        "programs": [
          "Bachelor’s and master’s options in business, computer science and sciences, alongside focused doctoral and professional degree opportunities."
        ],
        "funding": [
          "Entrance awards, graduate scholarships and project-based research funding may be available."
        ]
      }
    ],
    "outro": [
      [
        "The University of Prince Edward Island is the province’s university. ",
        [
          "The provincial post-secondary institution directory",
          "https://www.princeedwardisland.ca/en/topic/university-college-and-continued-education"
        ],
        " also identifies Holland College and Collège de l’Île, which are colleges rather than universities. The Atlantic Veterinary College is part of UPEI."
      ]
    ]
  }
];
