import imgSachithanantham from "@/assets/images/team-sachithanantham.jpg";
import imgArunkumar from "@/assets/images/team-arunkumar.jpg";
import imgMahendran from "@/assets/images/team-mahendran.jpg";
import imgAravind from "@/assets/images/team-aravind.jpg";
import imgGowtham from "@/assets/images/team-gowtham.jpg";

export interface TeamMember {
  slug: string;
  name: string;
  designation: string;
  departments: string[];
  qualification: string;
  experience: string;
  skills: string[];
  bio: string;
  image: string;
  featured: boolean;
}

export const team: TeamMember[] = [
  {
    slug: "sachithanantham-rangasamy",
    name: "Sachithanantham Rangasamy",
    designation: "Leadership & Data/AI",
    departments: ["Leadership & Data/AI"],
    qualification: "Mahendra Institutions · Microsoft Certified: Azure AI Fundamentals · Microsoft Certified: Azure AI Engineer Associate",
    experience: "13 years",
    skills: ["Leadership", "Data Visualization", "Predictive Analytics", "Artificial Intelligence"],
    bio: "Data & AI professional focused on analytics, predictive analytics, data visualization and technology-driven solutions. Recognized for translating business requirements into innovative solutions and contributing to engineering and analytics initiatives.",
    image: imgSachithanantham,
    featured: true,
  },
  {
    slug: "gowtham-j",
    name: "Gowtham J",
    designation: "Power Platform & Copilot Development",
    departments: ["Power Platform & Copilot Development"],
    qualification: "Microsoft GitHub Copilot Certification",
    experience: "7 years",
    skills: ["Power Apps", "Power Automate", "Copilot", "AI-Assisted Development"],
    bio: "Power Platform and Copilot-focused developer working with Microsoft technologies and AI-assisted development. His profile is connected with GitHub Copilot certification and professional development around AI-powered software development.",
    image: imgGowtham,
    featured: true,
  },
  {
    slug: "arunkumar-varadharajan",
    name: "Arunkumar Varadharajan",
    designation: "Data Analytics",
    departments: ["Data Analytics"],
    qualification: "Government College of Technology, Coimbatore · Microsoft Power BI Data Analyst · Microsoft Azure Fundamentals",
    experience: "4 years",
    skills: ["Power BI", "Data Analytics", "SQL", "DAX", "Microsoft Copilot"],
    bio: "Data Analyst and Data Consultant with hands-on experience transforming raw data into meaningful insights. Experienced with Power BI and Microsoft Copilot.",
    image: imgArunkumar,
    featured: true,
  },
  {
    slug: "mahendran-jayavelu",
    name: "Mahendran Jayavelu",
    designation: "Data Analytics, Power Platform & Copilot Development",
    departments: ["Data Analytics", "Power Platform & Copilot Development"],
    qualification: "Government Arts College, Salem · Microsoft PL-900: Power Platform Fundamentals",
    experience: "4 years",
    skills: ["Power BI", "Power Apps", "Power Platform", "Copilot Development"],
    bio: "Data and Power Platform professional with experience working with Power BI, Power Apps and Power Platform solutions. He also develops and delivers Copilot solutions, combining data analytics, low-code platforms and AI-assisted development.",
    image: imgMahendran,
    featured: true,
  },
  {
    slug: "j-aravind-laxman",
    name: "J Aravind Laxman",
    designation: "Power Platform & Copilot Development",
    departments: ["Power Platform & Copilot Development"],
    qualification: "Paavai Engineering College · 2018–2022",
    experience: "4 years",
    skills: ["Power Platform", "Power Apps", "Copilot", "Automation"],
    bio: "Experienced Power Platform Developer focused on designing and developing solutions using Microsoft's Power Platform ecosystem, with hands-on experience across Power Platform development and automation in professional environments.",
    image: imgAravind,
    featured: true,
  },
];
