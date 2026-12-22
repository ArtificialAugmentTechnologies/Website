import {
  Building2,
  Cpu,
  GraduationCap,
  Headset,
  Package,
  RefreshCcw,
  type LucideIcon,
} from "lucide-react";

import annapooranaMouPoster from "@/assets/images/collaborations/annapoorana-mou-2026.jpg";
import ksrctMouPoster from "@/assets/images/collaborations/ksrct-mou-2026.jpg";

/** Content for the Services, Collaborations and Careers pages (from the A² website prototype). */

export const services: { icon: LucideIcon; name: string; body: string }[] = [
  {
    icon: Package,
    name: "Product development",
    body: "Custom web and mobile apps for any vertical — retail, textiles, jewellery, hardware, services.",
  },
  {
    icon: Building2,
    name: "AI enablement for MSMEs",
    body: "Chatbots, document reading and AI agents that fit a small business budget.",
  },
  {
    icon: RefreshCcw,
    name: "Process automation",
    body: "Invoices, stock, reports and follow-ups that run themselves with Power Platform and AI agents.",
  },
  {
    icon: Headset,
    name: "Software support services",
    body: "Maintenance, hosting, cloud deployment and fixes for the software you already run.",
  },
  {
    icon: GraduationCap,
    name: "Industry AI Program",
    body: "Corporate AI training for teams, and industry programs for students and colleges.",
  },
  {
    icon: Cpu,
    name: "IoT development",
    body: "Connected devices and sensors that feed live data into your dashboards and apps.",
  },
];

export const collaborations = [
  {
    name: "K.S. Rangasamy College of Technology",
    body: "MoU · value-added programs and faculty development",
  },
  {
    name: "Annapoorana Engineering College",
    body: "MoU · internships, AI bootcamps and workshops",
  },
  { name: "JAIN University", body: "MoU · guest lectures, workshops and bootcamps" },
  { name: "SATNIVO, TIDEL Neo, Salem", body: "Collaborating to enable AI for MSMEs" },
];

export const openRoles = [
  { title: "AI engineering interns", mode: "Hybrid" },
  { title: "Freelance developers", mode: "Remote" },
  { title: "Corporate AI trainers", mode: "Part-time" },
  { title: "Marketing and finance interns", mode: "Salem / Bengaluru" },
];

export interface MouAnnouncement {
  partner: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  place: string;
  signatories: { name: string; role: string }[];
  benefits: { title: string; body: string }[];
  postUrl: string;
  poster?: { src: string; alt: string; width: number; height: number };
}

/** MoU announcements on the Collaborations page, newest first. Wording follows each LinkedIn post. */
export const mouAnnouncements: MouAnnouncement[] = [
  {
    partner: "Annapoorana Engineering College",
    title: "MoU signed with Annapoorana Engineering College, Salem",
    summary:
      "A² Technologies and Annapoorana Engineering College (Autonomous), Salem, have signed an MoU to bring real industry experience to students and close the gap between campus and the AI workplace.",
    date: "2026-12-21",
    dateLabel: "21 December 2026",
    place: "Annapoorana campus, Salem",
    signatories: [
      { name: "Priyanga Nagaraj", role: "Head of Business Operations, A² Technologies" },
      { name: "Dr. A. Anbuchezian", role: "Principal, Annapoorana Engineering College" },
    ],
    benefits: [
      {
        title: "Internships and hiring",
        body: "Interns work on live client AI projects with A²",
      },
      {
        title: "Industry AI training",
        body: "Corporate-style learning led by practising engineers",
      },
      {
        title: "Bootcamps and awareness",
        body: "AI bootcamps, workshops and awareness programs on campus",
      },
    ],
    postUrl: "https://lnkd.in/p/gjFJY3NM",
    poster: {
      src: annapooranaMouPoster,
      alt: "Poster: A² Technologies and Annapoorana Engineering College teams holding the signed MoU",
      width: 1280,
      height: 1600,
    },
  },
  {
    partner: "K.S. Rangasamy College of Technology",
    title: "MoU signed with the Department of MCA, K.S. Rangasamy College of Technology",
    summary:
      "A² Technologies has signed an MoU with the Department of MCA, K.S. Rangasamy College of Technology, Tiruchengode, to bring industry training, faculty development and AI workshops to the campus.",
    date: "2026-12-18",
    dateLabel: "18 December 2026",
    place: "KSRCT campus",
    signatories: [
      { name: "Priyanga Nagaraj", role: "Head of Operations, A² Technologies" },
      { name: "Dr. R. Gopalakrishnan", role: "Principal, K.S. Rangasamy College of Technology" },
    ],
    benefits: [
      { title: "Value-added courses", body: "40-hour industry tracks for students" },
      { title: "Faculty development", body: "Hands-on FDPs on GenAI and Power Platform" },
      { title: "AI workshops", body: "Agentic AI, GenAI and data analytics on campus" },
    ],
    postUrl: "https://lnkd.in/p/gFK8vJvH",
    poster: {
      src: ksrctMouPoster,
      alt: "Poster: A² Technologies and K.S. Rangasamy College of Technology exchanging the signed MoU",
      width: 1024,
      height: 1280,
    },
  },
];
