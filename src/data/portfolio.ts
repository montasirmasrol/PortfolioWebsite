export const personal = {
  name: "Montasir Chowdhury Masrol",
  heroGreeting: "Hi, I am Montasir Chowdhury Masrol.",
  currentRole: "AI Intern @ BIAI",
  email: "montasir.masrol@gmail.com",
  avatarUrl: "/Masrol.jpg",
  title:
    "Computer Science graduate, AI Intern at BIAI, and full-stack developer building LLM-powered SaaS products, modern web applications, and cross-platform mobile apps.",
  location: "Dhaka, Bangladesh",
  linkedIn: "https://www.linkedin.com/in/montasirmasrol",
  resumeUrl: "/Masrol.pdf",
  resumeDownloadName: "Montasir_Chowdhury_Masrol_Resume.pdf",
  tagline:
    "Building practical software at the intersection of artificial intelligence, full-stack SaaS development, mobile applications, and problem solving.",
  bio: [
    "I am Montasir Chowdhury Masrol, a Computer Science graduate from BRAC University and currently an AI Intern at the Bangladesh Institute of Artificial Intelligence (BIAI). I focus on building practical, production-minded software that combines modern full-stack engineering with applied machine learning and LLM capabilities.",
    "Across web, mobile, and AI projects, I work with Next.js, TypeScript, React, Python, Django, Flutter, Supabase, PostgreSQL, Firebase, and the OpenAI API. At BIAI, I contribute to AI-driven SaaS products and in-house software projects from planning through delivery.",
    "I enjoy turning complex requirements into clean, structured, and reliable products—whether that means extracting structured intelligence from unstructured customer messages, designing responsive dashboards, or solving algorithmic challenges.",
  ],
  interests: [
    "AI & LLM-Powered Applications",
    "Full-Stack SaaS Development",
    "Mobile App Development",
    "Problem Solving & Competitive Programming",
  ],
  highlights: [
    { label: "Current Role", value: "AI Intern @ BIAI" },
    { label: "Projects Built", value: "6+ Shipped" },
    { label: "Certifications", value: "12 Verified" },
    { label: "Education", value: "B.Sc. in CS · BRACU" },
  ],
};

export type EducationEntry = {
  school: string;
  degree: string;
  period?: string;
  location?: string;
  group?: string;
  year?: string;
};

export const education: EducationEntry[] = [
  {
    school: "BRAC University",
    degree: "Bachelor of Science in Computer Science",
    period: "October 2021 – December 2025",
    location: "Dhaka, Bangladesh",
  },
  {
    school: "Milestone College",
    degree: "Higher Secondary Certificate (HSC)",
    group: "Science",
    year: "2020",
  },
  {
    school: "Monipur High School",
    degree: "Secondary School Certificate (SSC)",
    group: "Science",
    year: "2018",
  },
];

export type ExperienceEntry = {
  company: string;
  shortName?: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  tags: string[];
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "BIAI (Bangladesh Institute of Artificial Intelligence)",
    shortName: "BIAI",
    role: "AI Intern",
    period: "Nov 2026 – Present",
    location: "Dhaka, Bangladesh",
    current: true,
    tags: ["Machine Learning", "LLM Integration", "AI SaaS", "In-House Projects"],
    bullets: [
      "Work on AI projects, including building and integrating machine learning and LLM-based features.",
      "Contribute to SaaS project development, working on AI-powered features for software-as-a-service products.",
      "Take part in in-house project development, collaborating with the team from planning through delivery.",
    ],
  },
];

export const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: "sparkles",
    skills: [
      "OpenAI API",
      "LLM Integration",
      "Artificial Intelligence",
      "Machine Learning",
      "Structured Data Extraction",
      "Data Analysis",
    ],
  },
  {
    title: "Languages",
    icon: "code",
    skills: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "Dart", "HTML", "CSS"],
  },
  {
    title: "Frameworks & UI",
    icon: "layers",
    skills: [
      "Next.js",
      "React",
      "Django",
      "Django REST Framework",
      "Flutter",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    title: "Databases & Backend",
    icon: "database",
    skills: [
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Firebase Realtime Database",
      "Firebase Authentication",
      "REST APIs",
    ],
  },
  {
    title: "CS Fundamentals",
    icon: "cpu",
    skills: [
      "Data Structures",
      "Algorithms",
      "Problem Solving",
      "Role-Based Access Control",
      "Web Security",
    ],
  },
  {
    title: "Tools & Deployment",
    icon: "wrench",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Firebase",
      "VS Code",
      "PythonAnywhere",
      "InfinityFree",
    ],
  },
];

export const socialLinks = [
  {
    name: "Gmail",
    url: "mailto:montasir.masrol@gmail.com",
    label: "Email Montasir Chowdhury Masrol",
  },
  {
    name: "GitHub",
    url: "https://github.com/montasirmasrol",
    label: "GitHub Profile",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/montasirmasrol",
    label: "LinkedIn Profile",
  },
  {
    name: "HackerRank",
    url: "https://www.hackerrank.com/profile/montasir_masrol",
    label: "HackerRank Profile",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/masrol123/",
    label: "LeetCode Profile",
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/montasirmasrol",
    label: "Codeforces Profile",
  },
];

export const certificates = [
  {
    title: "Software Engineer Certificate",
    issuer: "HackerRank",
    category: "Software Engineering",
    url: "https://www.hackerrank.com/certificates/03161230a02a",
  },
  {
    title: "Introduction to LLMs in Python",
    issuer: "DataCamp",
    category: "AI & LLMs",
    url: "https://www.datacamp.com/statement-of-accomplishment/course/62ce35770e479b77da7d64abf5b6a125d3780eea?raw=1",
  },
  {
    title: "Elements of AI",
    issuer: "University of Helsinki",
    category: "AI & LLMs",
    url: "https://certificates.mooc.fi/validate/ckhz2degoch",
  },
  {
    title: "REST API (Intermediate)",
    issuer: "HackerRank",
    category: "Backend & APIs",
    url: "https://www.hackerrank.com/certificates/0121c0964c14",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    category: "Databases",
    url: "https://www.hackerrank.com/certificates/b6c3debe306d",
  },
  {
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    category: "Algorithms",
    url: "https://www.hackerrank.com/certificates/b5b3ce672480",
  },
  {
    title: "React (Basic)",
    issuer: "HackerRank",
    category: "Frontend",
    url: "https://www.hackerrank.com/certificates/891a6c50807b",
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    category: "Frontend",
    url: "https://www.hackerrank.com/certificates/ec68b935e859",
  },
  {
    title: "Python",
    issuer: "freeCodeCamp",
    category: "Python",
    url: "https://www.freecodecamp.org/certification/montasirmasrol/python-v9",
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    category: "Python",
    url: "https://www.hackerrank.com/certificates/0decc147a78e",
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    category: "Algorithms",
    url: "https://www.hackerrank.com/certificates/446c200c48bd",
  },
  {
    title: "CSS (Basic)",
    issuer: "HackerRank",
    category: "Frontend",
    url: "https://www.hackerrank.com/certificates/d4093c73c690",
  },
];

export type ProjectCategory = "AI & SaaS" | "Full-Stack" | "Mobile" | "Security";

export type ProjectEntry = {
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  liveDemo?: string;
};

export const projects: ProjectEntry[] = [
  {
    title: "SmartCRM",
    subtitle: "AI-Powered Enquiry Intelligence & Pipeline SaaS",
    category: "AI & SaaS",
    featured: true,
    description:
      "Built an AI-powered CRM platform that transforms incoming unstructured messages into structured enquiry records and automatically generates weekly executive summaries, paired with an interactive SaaS dashboard and pipeline view.",
    highlights: [
      "Extracts structured enquiry details (client info, intent, and key requirements) from incoming messages using server-side OpenAI API integration.",
      "Automatically generates weekly summaries to surface trends, lead activity, and actionable pipeline insights.",
      "Features a responsive SaaS workspace with a collapsible sidebar, analytics dashboard (Recharts), enquiries workspace, and stage-based pipeline view.",
      "Backed by Supabase PostgreSQL & Auth with strict server-only data/AI route boundaries and Zod input validation.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "OpenAI API",
      "shadcn/ui",
      "Recharts",
      "Zod",
    ],
    github: "https://github.com/montasirmasrol/biai-smart-crm",
    liveDemo: "https://biai-smart-crm-nine.vercel.app/",
  },
  {
    title: "My Legal Advisor",
    subtitle: "Role-Based Legal Consultation Web Platform",
    category: "Full-Stack",
    description:
      "Built a role-based legal consultation web platform connecting users with lawyers for online and offline appointments, complete with automated notifications, Google Meet links, and real-time messaging.",
    highlights: [
      "Separate role-based workflows for clients, lawyers, and administrators.",
      "Appointment scheduling with automated email notifications and Google Meet link generation.",
      "REST API integration and real-time messaging built with Django REST Framework.",
    ],
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "SQLite",
      "REST API",
      "Real-Time Messaging",
      "PythonAnywhere",
    ],
    github: "https://github.com/montasirmasrol/mylegaladvisor",
    liveDemo: "https://masrol12345.pythonanywhere.com/",
  },
  {
    title: "Danew Ecommerce",
    subtitle: "Modern Responsive Storefront Application",
    category: "Full-Stack",
    description:
      "Developed a responsive ecommerce web application with clean product browsing, modular UI components, and streamlined shopping workflows deployed on Vercel.",
    highlights: [
      "Responsive storefront layout with intuitive category and product discovery.",
      "Reusable React and Tailwind CSS UI components optimized for desktop and mobile.",
      "Deployed with Next.js on Vercel for fast page loads and clean navigation.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel", "Responsive UI"],
    github: "https://github.com/montasirmasrol/DanewEcommerce",
    liveDemo: "https://danew-ecommerce.vercel.app/",
  },
  {
    title: "My Legal Advisor Mobile App",
    subtitle: "Cross-Platform Flutter & Firebase Legal App",
    category: "Mobile",
    description:
      "Developed a cross-platform mobile application using Flutter and Firebase to support appointment booking and real-time communication between users and lawyers.",
    highlights: [
      "Role-based authentication and access control for users, lawyers, and admins.",
      "Real-time booking and messaging powered by Firebase Realtime Database.",
      "Consistent cross-platform experience built with Flutter and Dart.",
    ],
    tech: [
      "Flutter",
      "Dart",
      "Firebase Authentication",
      "Firebase Realtime Database",
      "Role-Based Access Control",
    ],
    github: "https://github.com/montasirmasrol/MyLegalAdvisorApp",
  },
  {
    title: "Car Workshop",
    subtitle: "Service & Customer Management Web App",
    category: "Full-Stack",
    description:
      "Developed a database-driven car workshop management website supporting service browsing, customer interactions, and workshop operations.",
    highlights: [
      "Service catalog and booking workflows backed by PHP and MySQL.",
      "Dynamic customer-facing interface with JavaScript and responsive styling.",
      "Deployed live on InfinityFree hosting.",
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "InfinityFree"],
    github: "https://github.com/montasirmasrol/CarWorkshop",
    liveDemo: "https://carworkshop.infinityfree.io/",
  },
  {
    title: "CSE447 Secure Authentication System",
    subtitle: "Security-Focused Web Authentication Architecture",
    category: "Security",
    description:
      "Built a secure authentication web application focusing on user data protection, defensive login workflows, and cryptographic best practices.",
    highlights: [
      "Implemented salted password hashing to protect credentials against rainbow table attacks.",
      "Added encrypted user data handling to reduce common authentication vulnerabilities.",
      "Designed around secure software engineering principles for the CSE447 security course.",
    ],
    tech: [
      "Authentication",
      "Password Hashing",
      "Salting",
      "Encryption",
      "Web Security",
      "Secure Software Design",
    ],
    github:
      "https://github.com/montasirmasrol/CSE447_Project_Secure_AuthenticationSystem",
  },
];

export const codingPlatforms = [
  {
    name: "HackerRank",
    description:
      "HackerRank profile featuring 11 verified skill certificates, 4 badges, and continuous practice in programming, SQL, REST API, JavaScript, React, and software engineering.",
    url: "https://www.hackerrank.com/profile/montasir_masrol",
    stat: "11 Certificates · 4 Badges",
  },
  {
    name: "LeetCode",
    description:
      "Regularly practicing data structures, algorithms, programming contests, and problem-solving challenges on LeetCode.",
    url: "https://leetcode.com/u/masrol123/",
    stat: "Contests & Algorithms",
  },
  {
    name: "Codeforces",
    description:
      "Active on Codeforces for programming contests, competitive programming, and improving problem-solving speed and accuracy.",
    url: "https://codeforces.com/profile/montasirmasrol",
    stat: "Competitive Programming",
  },
];

export type NavLink = {
  href: string;
  label: string;
  external?: boolean;
};

export const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];
