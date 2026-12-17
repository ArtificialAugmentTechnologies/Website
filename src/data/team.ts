export interface TeamMember {
  slug: string;
  name: string;
  designation: string;
  departments: string[];
  qualification?: string;
  experience?: string;
  skills: string[];
  bio: string;
  featured: boolean;
}

export const team: TeamMember[] = [
  {
    slug: "subhalakshmi-c-n",
    name: "Subhalakshmi C N",
    designation: "Head of Human Resources",
    departments: ["Leadership"],
    experience: "10+ years in HR",
    skills: [
      "Talent acquisition",
      "Employee relations",
      "HR policy & compliance",
      "Learning & development",
    ],
    bio: "Leads hiring, onboarding and people development at A² Technologies, and helps grow our internship programme.",
    featured: true,
  },
  {
    slug: "priyanga-nagaraj",
    name: "Priyanga Nagaraj",
    designation: "Head of Business Operations",
    departments: ["Leadership"],
    qualification: "Commerce, computer applications and finance",
    skills: [
      "Business strategy",
      "Operations management",
      "Client management",
      "Budgeting & finance",
    ],
    bio: "Runs day-to-day operations and finance, and builds our client and college partnerships.",
    featured: true,
  },
  {
    slug: "gokul-ramesh",
    name: "Gokul Ramesh",
    designation: "Global AI Mentor & Solutions Engineer",
    departments: ["Mentors"],
    skills: ["AI solutions", "Solutions engineering", "Mentoring"],
    bio: "Based in Oldenburg, Germany. Mentors our interns on client AI projects.",
    featured: true,
  },
  {
    slug: "hariharan-s",
    name: "Hariharan S",
    designation: "AI Full Stack Intern",
    departments: ["Interns"],
    qualification: "B.Sc. IT · MCA (pursuing), K.S. Rangasamy College of Technology",
    skills: ["GenAI", "Python for AI", "JavaScript", "SQL", "GitHub"],
    bio: "Works on real client projects and helps build AI-powered products for small and medium businesses.",
    featured: true,
  },
];
