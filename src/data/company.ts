export const company = {
  name: "A² Technologies",
  shortName: "A² Technologies",
  /** The live site's address, used for canonical links, link previews and the sitemap. */
  siteUrl: "https://artificialaugmenttechnologies.com",
  tagline: "Augmenting Intelligence. Amplifying Impact.",
  description:
    "A² Technologies develops data, AI and automation projects for clients, and runs internships where interns work alongside our team.",
  email: "admin@artificialaugmenttechnologies.com",
  phone: "+91 93443 52823",
  offices: [
    {
      label: "Head office, Bengaluru",
      lines: [
        "No. 6, 5th Main, 8th Block, Mallapareddy Layout,",
        "Koramangala 8th Block, Bengaluru 560095",
      ],
    },
    {
      label: "Branch office, Salem",
      lines: [
        "No. 45, 1st Floor, Kalaimagal Street,",
        "near City Express Parcel Service,",
        "Swarnapuri, Salem 636016",
      ],
    },
  ],
  hours: "Mon – Sat · 9:00 AM to 7:00 PM IST",
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/artificialaugmenttech/posts/?feedView=all",
    },
    { label: "Instagram", href: "https://www.instagram.com/artificialaugmenttech" },
  ],
} as const;

/** Areas we deliver client projects in; interns join the same areas. */
export const workAreas = [
  {
    slug: "data-analytics",
    name: "Data Analytics",
    body: "Reporting, data models and interactive Power BI dashboards that turn raw data into decisions.",
  },
  {
    slug: "python-development",
    name: "Python Development",
    body: "Backend services, APIs and database-driven applications.",
  },
  {
    slug: "ai-ml",
    name: "AI & ML",
    body: "Predictive models, AI assistants and agent workflows built around a client's own data.",
  },
  {
    slug: "power-platform-copilot",
    name: "Power Platform & Copilot",
    body: "Power Apps, Power Automate and Copilot solutions that automate everyday work.",
  },
];

/** Key figures shown in the band under the homepage hero animation. */
export const keyFigures = [
  { value: "30+", label: "people — engineers, mentors and interns" },
  { value: "6", label: "business verticals" },
  { value: "3", label: "live client builds this quarter" },
  { value: "2", label: "offices — Bengaluru and Salem" },
];

export const whyChooseUs = [
  {
    title: "Real client projects",
    body: "We design, build and deliver working solutions for our clients.",
  },
  {
    title: "Internships on real work",
    body: "Interns contribute to projects instead of practising on made-up exercises.",
  },
  {
    title: "Experienced team",
    body: "Our people work across data, AI, Power Platform and Copilot development.",
  },
];

export const faqs = [
  {
    q: "What does A² Technologies do?",
    a: "We develop projects for clients in data analytics, Python, AI and ML, and Power Platform, and we run internships alongside that work.",
  },
  {
    q: "Which areas can I intern in?",
    a: "Data Analytics, Python Development, AI & ML, and Power Platform & Copilot. Choose the area you want in the application form.",
  },
  {
    q: "How do I apply for an internship?",
    a: "Fill in the form on the Internships page. We review your application and get in touch about the next steps.",
  },
  {
    q: "How do I start a project with you?",
    a: "Send us a message through the Contact page describing what you need, and we will reply to discuss it.",
  },
];
