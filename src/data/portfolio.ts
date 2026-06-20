export const personal = {
  name: "Montasir Chowdhury Masrol",
  heroGreeting: "Hi, I am Montasir Chowdhury Masrol.",
  email: "montasir.masrol@gmail.com",
  title:
    "Computer Science graduate, full-stack developer, and AI enthusiast with experience in web development, mobile app development, project management, sales, and problem solving.",
  location: "Dhaka, Bangladesh",
  linkedIn: "https://www.linkedin.com/in/montasirmasrol",
  resumeUrl: "/Masrol.pdf",
  resumeDownloadName: "Montasir_Chowdhury_Masrol_Resume.pdf",
  tagline:
    "Building practical software at the intersection of full-stack development, mobile applications, artificial intelligence, and problem solving.",
  bio: [
    "I am Montasir Chowdhury Masrol, a Computer Science graduate from BRAC University with hands-on experience in full-stack web development, mobile app development, and problem solving. I enjoy building practical software solutions using technologies such as Python, PHP, JavaScript, Django, React, Flutter, Firebase, MySQL, PostgreSQL, SQLite, and REST APIs.",
    "My interests include artificial intelligence, machine learning, scalable web applications, mobile applications, and secure software systems. Alongside my technical background, I am currently gaining professional experience as a Project Management & Sales Executive, where I work on project coordination, client communication, proposal preparation, sales strategy, and business development.",
    "I am passionate about combining technical skills, communication, and analytical thinking to build useful products and contribute to impactful software projects.",
  ],
  interests: [
    "Full-Stack Development",
    "Mobile App Development",
    "Artificial Intelligence & Machine Learning",
    "Problem Solving & Competitive Programming",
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
    degree: "HSC",
    group: "Science",
    year: "2020",
  },
  {
    school: "Monipur High School",
    degree: "SSC",
    group: "Science",
    year: "2018",
  },
];

export const experience = [
  {
    company: "ALHRI AGENCY",
    role: "Project Management & Sales Executive",
    period: "May 2026 – Present",
    location: "Dhaka, Bangladesh",
    bullets: [
      "Coordinate project activities, timelines, and communication between clients and internal teams to support smooth project delivery.",
      "Assist in preparing project proposals, progress updates, and client-facing documentation.",
      "Support sales strategy, client acquisition, and business development initiatives.",
      "Communicate with stakeholders to understand requirements, maintain relationships, and identify new opportunities.",
      "Combine technical understanding with business communication to support solution-based project planning and delivery.",
    ],
  },
];

export const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "PHP", "JavaScript", "HTML", "CSS", "SQL", "Dart"],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "Django",
      "Django REST Framework",
      "React",
      "Next.js",
      "Flutter",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    title: "Databases & Backend",
    skills: [
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Firebase Realtime Database",
      "Firebase Authentication",
      "REST APIs",
    ],
  },
  {
    title: "AI, Data Science & CS Concepts",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analysis",
      "Data Structures",
      "Algorithms",
      "Problem Solving",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Firebase",
      "VS Code",
      "PythonAnywhere",
      "Vercel",
      "InfinityFree",
    ],
  },
  {
    title: "Business & Professional Skills",
    skills: [
      "Project Management",
      "Sales Strategy",
      "Client Communication",
      "Proposal Preparation",
      "Business Development",
      "Team Collaboration",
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
    title: "REST API (Intermediate)",
    issuer: "HackerRank",
    category: "REST APIs",
    url: "https://www.hackerrank.com/certificates/0121c0964c14",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    category: "SQL",
    url: "https://www.hackerrank.com/certificates/b6c3debe306d",
  },
  {
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    category: "Problem Solving",
    url: "https://www.hackerrank.com/certificates/b5b3ce672480",
  },
  {
    title: "React (Basic)",
    issuer: "HackerRank",
    category: "React",
    url: "https://www.hackerrank.com/certificates/891a6c50807b",
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    category: "JavaScript",
    url: "https://www.hackerrank.com/certificates/ec68b935e859",
  },
  {
    title: "Python",
    issuer: "freeCodeCamp",
    category: "Python",
    url: "https://www.freecodecamp.org/certification/montasirmasrol/python-v9",
  },
  {
    title: "Elements of AI",
    issuer: "University of Helsinki",
    category: "Artificial Intelligence",
    url: "https://certificates.mooc.fi/validate/ckhz2degoch",
  },
  {
    title: "Introduction to LLMs in Python",
    issuer: "DataCamp",
    category: "Machine Learning",
    url: "https://www.datacamp.com/statement-of-accomplishment/course/62ce35770e479b77da7d64abf5b6a125d3780eea?raw=1",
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
    category: "Problem Solving",
    url: "https://www.hackerrank.com/certificates/446c200c48bd",
  },
  {
    title: "CSS (Basic)",
    issuer: "HackerRank",
    category: "CSS",
    url: "https://www.hackerrank.com/certificates/d4093c73c690",
  },
];

export const projects = [
  {
    title: "Danew Ecommerce",
    description:
      "Developed a responsive ecommerce web application with product browsing, modern UI components, and a user-friendly shopping experience. The project focuses on frontend design, clean navigation, responsive layouts, and practical ecommerce workflows.",
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel", "Responsive UI"],
    github: "https://github.com/montasirmasrol/DanewEcommerce",
    liveDemo: "https://danew-ecommerce.vercel.app/",
  },
  {
    title: "My Legal Advisor",
    description:
      "Built a role-based legal consultation web platform connecting users with lawyers for online and offline appointments. The system includes appointment booking, lawyer/user workflows, REST API integration, automated email notifications, Google Meet link generation, real-time messaging, and admin account management.",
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
    title: "Car Workshop",
    description:
      "Developed a car workshop management website to support service browsing, customer interaction, and workshop-related workflows. The project demonstrates practical web development skills using PHP, database-driven features, and deployment on a live hosting platform.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "InfinityFree"],
    github: "https://github.com/montasirmasrol/CarWorkshop",
    liveDemo: "https://carworkshop.infinityfree.io/",
  },
  {
    title: "My Legal Advisor Mobile App",
    description:
      "Developed a cross-platform mobile application using Flutter and Firebase to support appointment booking and communication between users and lawyers. The app includes role-based authentication, real-time database integration, and separate workflows for users, lawyers, and administrators.",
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
    title: "CSE447 Secure Authentication System",
    description:
      "Built a secure authentication-based web application as part of the CSE447 course, focusing on user data protection and secure login workflows. The project implemented password hashing, salting, and encrypted user data handling to strengthen account security and reduce common authentication risks.",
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
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];
