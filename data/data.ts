// ============================================================
// data.ts — Portfolio Data (Pragadeesh KG)
// ============================================================

export const siteConfig = {
  name: "Pragadeesh KG",
  role: "Full Stack Developer",
  tagline: "Building modern web experiences with clean code & creative thinking.",
  email: "pragadeesh621@gmail.com",
  phone: "+91 9500954816",
  location: "Chennai, India",
  resumeUrl: "/resume.pdf",
  availableForWork: true,
};

// ─── NAVIGATION ─────────────────────────────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// ─── HERO ───────────────────────────────────────────────────
export const heroData = {
  greeting: "Hi, I'm",
  name: "Pragadeesh KG",
  role: "Full Stack Developer",
  description:
    "A BCA graduate passionate about Fullstack Web Development, Cloud Computing, and Cyber Security. I love building impactful web applications and continuously expanding my skill set.",
  cta: {
    primary: { label: "View My Work", href: "#projects" },
    secondary: { label: "Download CV", href: siteConfig.resumeUrl },
  },
  socials: [
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/pragadeesh-kg",
      icon: "linkedin",
    },
    {
      platform: "Email",
      url: "mailto:pragadeesh621@gmail.com",
      icon: "email",
    },
  ],
};

// ─── ABOUT ──────────────────────────────────────────────────
export const aboutData = {
  bio: [
    "I'm Pragadeesh KG, a BCA graduate from St. Joseph's College of Arts & Science (Autonomous). I'm driven by a passion for building elegant web solutions and exploring emerging technologies.",
    "My interests span Fullstack Web Development, Cloud Computing, and Cyber Security. Beyond code, I enjoy Chess, Photography, Music, and Cooking — I believe creativity fuels better engineering.",
  ],
  image: "/images/profile.jpg",
  education: [
    {
      degree: "BCA",
      institution: "St. Joseph's College of Arts & Science (Autonomous)",
      year: "2025",
      score: "6.03 CGPA",
    },
    {
      degree: "HSC",
      institution: "Sri Saraswathi Vidyalaya Matric Higher Secondary School",
      year: "2022",
      score: "70%",
    },
    {
      degree: "SSLC",
      institution: "St. Joseph's Higher Secondary School",
      year: "2020",
      score: "52%",
    },
  ],
  facts: [
    { label: "Degree", value: "BCA" },
    { label: "Graduation", value: "2025" },
    { label: "Location", value: "Chennai" },
    { label: "Status", value: "Open to Work" },
  ],
  languages: ["Tamil", "English", "Telugu"],
  hobbies: ["Music", "Cooking", "Driving", "Chess", "Photography", "Editing"],
};

// ─── SKILLS ─────────────────────────────────────────────────
export type SkillCategory = {
  category: string;
  icon: string;
  skills: { name: string; level: number }[];
};

export const skillsData: SkillCategory[] = [
  {
    category: "Web Development",
    icon: "🌐",
    skills: [
      { name: "HTML", level: 5 },
      { name: "CSS", level: 4 },
      { name: "JavaScript", level: 3 },
      { name: "PHP", level: 3 },
      { name: "MySQL", level: 3 },
    ],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    skills: [
      { name: "C++", level: 4 },
      { name: "C#", level: 3 },
      { name: "Python", level: 3 },
      { name: "Java", level: 3 },
    ],
  },
  {
    category: "Tools & Software",
    icon: "🛠️",
    skills: [
      { name: "MS PowerPoint", level: 5 },
      { name: "MS Word", level: 5 },
      { name: "MS Excel", level: 4 },
    ],
  },
  {
    category: "Soft Skills",
    icon: "🤝",
    skills: [
      { name: "Critical Thinking", level: 5 },
      { name: "Team Player", level: 5 },
      { name: "Adaptability", level: 4 },
      { name: "Punctuality", level: 5 },
    ],
  },
];

// ─── AREAS OF INTEREST ──────────────────────────────────────
export const interests = [
  { label: "Fullstack Web Development", icon: "🖥️" },
  { label: "Cloud Computing", icon: "☁️" },
  { label: "Cyber Security", icon: "🔐" },
  { label: "Coding", icon: "👨‍💻" },
];

// ─── PROJECTS ───────────────────────────────────────────────
export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export const projectsData: Project[] = [
  {
    id: 1,
    title: "E-Learning Platform with Gamification",
    description:
      "Designed and developed a web-based e-learning platform enriched with gamification features to boost learner engagement and motivation. Includes quizzes, badges, and progress tracking.",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "/images/projects/elearning.png",
    featured: true,
  },
];

// ─── CONTACT ────────────────────────────────────────────────
export const contactData = {
  heading: "Let's Connect",
  subheading:
    "I'm actively looking for opportunities. Whether you have a project, a question, or just want to say hi — feel free to reach out!",
  email: siteConfig.email,
  phone: siteConfig.phone,
  socials: [
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/pragadeesh-kg",
      handle: "pragadeesh-kg",
      icon: "linkedin",
    },
    {
      platform: "Email",
      url: "mailto:pragadeesh621@gmail.com",
      handle: "pragadeesh621@gmail.com",
      icon: "email",
    },
  ],
};

// ─── FOOTER ─────────────────────────────────────────────────
export const footerData = {
  name: siteConfig.name,
  builtWith: "Built with Next.js & Tailwind CSS",
  year: new Date().getFullYear(),
  navLinks,
};
