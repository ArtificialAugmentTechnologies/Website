import {
  AppWindow,
  BarChart3,
  Bot,
  BrainCog,
  Cloud,
  CloudCog,
  FileScan,
  Gem,
  GraduationCap,
  HandCoins,
  Megaphone,
  MessagesSquare,
  RefreshCcw,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import smjDemo from "@/assets/videos/smj-jewellery-demo.mp4";
import satnivoPoster from "@/assets/images/partners/satnivo-poster.png";

/* ------------------------------------------------------------------ */
/* Solutions (Applications menu → Solutions)                          */
/* ------------------------------------------------------------------ */

export interface Solution {
  slug: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  deliver: string[];
}

export interface SolutionGroup {
  label: string;
  solutions: Solution[];
}

export const solutionGroups: SolutionGroup[] = [
  {
    label: "AI",
    solutions: [
      {
        slug: "ai-applications",
        name: "AI Applications",
        icon: AppWindow,
        summary: "Business apps with AI built in, so everyday work like billing, stock and reporting needs fewer clicks.",
        deliver: [
          "Web and mobile apps designed around how your business runs",
          "AI features such as smart search, suggestions and auto-filled forms",
          "Integration with the tools and data you already use",
        ],
      },
      {
        slug: "conversational-ai",
        name: "Conversational AI",
        icon: MessagesSquare,
        summary: "Chat assistants that answer customers and staff on your website, WhatsApp or internal tools.",
        deliver: [
          "Assistants that answer from your own documents and data",
          "WhatsApp and website chat for orders, updates and enquiries",
          "Hand-over to a person whenever the assistant is unsure",
        ],
      },
      {
        slug: "custom-ai",
        name: "Custom AI",
        icon: BrainCog,
        summary: "AI models shaped around a specific business problem, from forecasting to classification.",
        deliver: [
          "Problem discovery with your team before any model is built",
          "Predictive models trained on your own historical data",
          "Deployment into the apps and reports your team already uses",
        ],
      },
      {
        slug: "document-ai",
        name: "Document AI",
        icon: FileScan,
        summary: "Read invoices, bills and forms automatically and move the details into your systems.",
        deliver: [
          "Extraction of fields from invoices, receipts and forms",
          "Validation rules that flag missing or mismatched values",
          "Automatic posting into stock, billing or accounting records",
        ],
      },
      {
        slug: "generative-ai",
        name: "Generative AI",
        icon: Sparkles,
        summary: "Draft content, summarise information and answer questions with large language models.",
        deliver: [
          "Summaries of reports, emails and long documents",
          "Drafting of replies, product descriptions and marketing messages",
          "Retrieval over your own content so answers stay grounded",
        ],
      },
      {
        slug: "agentic-ai",
        name: "Agentic AI",
        icon: Bot,
        summary: "AI agents that carry out multi-step tasks across your tools, with people approving key steps.",
        deliver: [
          "Agents that read, decide and act across several systems",
          "Approval steps so people stay in control of important actions",
          "Logs of every action for review and improvement",
        ],
      },
    ],
  },
  {
    label: "Data",
    solutions: [
      {
        slug: "data-analytics",
        name: "Data & Analytics",
        icon: BarChart3,
        summary: "Turn sales and operations data into clear, live business insight.",
        deliver: [
          "Data models that bring scattered spreadsheets and systems together",
          "Interactive Power BI dashboards for owners and managers",
          "Scheduled reports delivered without manual effort",
        ],
      },
      {
        slug: "marketing-analytics",
        name: "Marketing Analytics",
        icon: Megaphone,
        summary: "Understand which campaigns, channels and customers bring in revenue.",
        deliver: [
          "Campaign and channel performance in one view",
          "Customer segments based on purchase behaviour",
          "Targeted WhatsApp and email campaigns from those segments",
        ],
      },
    ],
  },
  {
    label: "Cloud",
    solutions: [
      {
        slug: "infrastructure-modernization",
        name: "Infrastructure Modernization",
        icon: Server,
        summary: "Move from ageing servers and local setups to reliable, scalable infrastructure.",
        deliver: [
          "Assessment of current servers, storage and workloads",
          "A migration plan that keeps the business running",
          "Monitoring and backups set up from day one",
        ],
      },
      {
        slug: "cloud-security",
        name: "Cloud Security",
        icon: ShieldCheck,
        summary: "Keep business data and applications safe as they move to the cloud.",
        deliver: [
          "Access controls so people only see what they need",
          "Encryption, backups and recovery plans",
          "Regular reviews of configuration and permissions",
        ],
      },
      {
        slug: "application-modernization",
        name: "Application Modernization",
        icon: RefreshCcw,
        summary: "Update legacy software so it is easier to use, maintain and connect.",
        deliver: [
          "Rebuilds of old desktop or spreadsheet-based tools as web apps",
          "APIs that connect older systems to newer ones",
          "Phased releases so teams can switch over gradually",
        ],
      },
      {
        slug: "cloud-transformation",
        name: "Cloud Transformation",
        icon: CloudCog,
        summary: "Secure, scalable deployment on the cloud, without the complexity.",
        deliver: [
          "Cloud strategy matched to your size and budget",
          "Deployment of apps, data and AI workloads on Azure or AWS",
          "Cost tracking so cloud spending stays predictable",
        ],
      },
    ],
  },
];

export const solutions = solutionGroups.flatMap((g) => g.solutions.map((s) => ({ ...s, group: g.label })));

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Products (Applications menu → Products & Platforms)                */
/* ------------------------------------------------------------------ */

export interface Product {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  summary: string;
  features: { title: string; body: string }[];
  video?: { src: string; title: string };
}

export const products: Product[] = [
  {
    slug: "smj-jewellery",
    name: "SMJ Jewellery",
    icon: Gem,
    tagline: "Inventory and billing for jewellery businesses",
    summary:
      "Retail and wholesale billing, gold and silver stock, reports and WhatsApp marketing in one system built for jewellery shops.",
    features: [
      { title: "Retail and wholesale billing", body: "Create bills for walk-in customers and wholesale buyers from one place." },
      { title: "Gold and silver stock", body: "Track stock by metal and item so you always know what is on hand." },
      { title: "Business reports", body: "See sales and stock reports without building spreadsheets by hand." },
      { title: "WhatsApp marketing", body: "Reach customers with offers and updates over WhatsApp." },
    ],
    video: { src: smjDemo, title: "SMJ Jewellery product demo" },
  },
  {
    slug: "chit-app",
    name: "Chit App",
    icon: HandCoins,
    tagline: "Chit fund management in one app",
    summary: "Members, monthly collections, auctions and payouts tracked in one app.",
    features: [
      { title: "Member records", body: "Keep every member's details and chit groups in one place." },
      { title: "Monthly collections", body: "Record payments and see who is due at a glance." },
      { title: "Auctions", body: "Run and record each month's auction." },
      { title: "Payouts", body: "Track payouts so balances stay accurate." },
    ],
  },
  {
    slug: "agamathi-kalvi",
    name: "Agamathi Kalvi",
    icon: GraduationCap,
    tagline: "A product developed by A² Technologies",
    summary: "Agamathi Kalvi is one of the products built and supported by A² Technologies. Contact us for a walkthrough.",
    features: [],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Partners                                                           */
/* ------------------------------------------------------------------ */

export interface Partner {
  slug: string;
  name: string;
  location: string;
  headline: string;
  intro: string;
  focus: { title: string; body: string }[];
  services: { icon: LucideIcon; title: string; body: string }[];
  poster: { src: string; alt: string; width: number; height: number };
}

export const partners: Partner[] = [
  {
    slug: "satnivo",
    name: "SATNIVO",
    location: "TIDEL Neo Tech Park, Salem",
    headline: "Enabling AI for every MSME",
    intro:
      "Artificial Augment Technologies and SATNIVO have joined hands as strategic partners to bring practical, affordable AI to micro, small and medium enterprises, automating everyday processes and solving real business problems.",
    focus: [
      { title: "Automate", body: "Cut manual work across sales, billing, inventory and operations." },
      { title: "Affordable AI", body: "Simple, low-cost AI solutions built for MSME budgets." },
      { title: "Real outcomes", body: "Solutions shaped around your business problem, not hype." },
    ],
    services: [
      { icon: RefreshCcw, title: "Process Automation", body: "Power Platform and AI workflows for approvals, billing, stock and reports." },
      { icon: Bot, title: "AI Agents & Chatbots", body: "Assistants that answer customers and staff from your own documents." },
      { icon: BarChart3, title: "Data & Dashboards", body: "Turn sales and operations data into clear, live business insight." },
      { icon: AppWindow, title: "Web & Business Apps", body: "Custom websites and apps built around how your business runs." },
      { icon: Cloud, title: "Cloud Enablement", body: "Secure, scalable deployment on the cloud, without the complexity." },
    ],
    poster: {
      src: satnivoPoster,
      alt: "Proudly collaborating: A² Technologies × SATNIVO at TIDEL Neo Tech Park, Salem. Enabling AI for every MSME with process automation, AI agents and chatbots, data and dashboards, web and business apps, cloud enablement and GenAI solutions.",
      width: 540,
      height: 682,
    },
  },
];

export function getPartner(slug: string) {
  return partners.find((p) => p.slug === slug);
}

/** How every engagement runs, from the A² × SATNIVO material. */
export const approach = [
  { title: "Discover", body: "Understand your business problem." },
  { title: "Prototype", body: "Build a quick proof of concept." },
  { title: "Deploy", body: "Go live in your daily operations." },
  { title: "Support", body: "Train your team and keep improving." },
];
