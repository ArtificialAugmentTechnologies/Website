export const company = {
  name: "A² Technologies",
  shortName: "A² Technologies",
  tagline: "Augmenting Intelligence. Amplifying Impact.",
  description:
    "A² Technologies develops data, AI and automation projects for clients, and runs internships where interns work alongside our team.",
  email: "contact@a2technologies.in",
  phone: "+91 80 4711 2200",
  address: {
    line1: "A² Technologies, 4th Block",
    line2: "Koramangala, Bengaluru 560034",
    country: "India",
  },
  hours: "Mon – Sat · 9:00 AM to 7:00 PM IST",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
    { label: "X", href: "https://x.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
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

export const highlights = [
  { value: "Client", label: "Project delivery" },
  { value: "Real", label: "Internship work" },
  { value: String(workAreas.length), label: "Areas of work" },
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
