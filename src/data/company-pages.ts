import {
  Building2,
  Cpu,
  GraduationCap,
  Headset,
  Package,
  RefreshCcw,
  type LucideIcon,
} from "lucide-react";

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
