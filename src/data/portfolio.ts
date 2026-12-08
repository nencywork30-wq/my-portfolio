export const profile = {
  name: "Nency Shah",
  initials: "NS",
  role: "UI / Frontend Developer",
  email: "nencywork30@gmail.com",
  phone: "+91 99047 62984",
  phoneHref: "tel:+919904762984",
  location: "Kalol, Gandhinagar, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/nency-shah-354377179",
  cv: "/resume/nency-shah-cv.pdf",
  intro: "I turn Figma designs into fast, responsive and accessible web applications.",
  about: [
    "I started in web design, building wireframes and prototypes in Figma and Adobe XD. That background still shapes how I think about layout, typography and design systems when I write code.",
    "Today I lead UI development at Devine Globe Technologies, where I work on admin dashboards for AI-powered SaaS and build reusable component libraries. My frontend work centers on React, Next.js, TypeScript and Tailwind CSS.",
  ],
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const metrics = [
  { value: "4+", label: "Years of experience" },
  { value: "10+", label: "Responsive interfaces at Nimblechapps" },
  { value: "30%", label: "Reduction in client data-entry time" },
];

export interface Experience {
  role: string;
  company: string;
  dates: string;
  location: string;
  points: string[];
  tools: string[];
}

export const experience: Experience[] = [
  {
    role: "UI Developer (Lead)",
    company: "Devine Globe Technologies",
    dates: "Oct 2024 – Present",
    location: "Ahmedabad",
    points: [
      "Lead frontend development for React and Mantine admin dashboards for AI-powered SaaS, reducing client data-entry time by 30%.",
      "Built a reusable MUI component library shared across projects, improving brand consistency and speeding up development of new screens.",
      "Translate business requirements into Figma wireframes and high-fidelity interactive prototypes with stakeholders and product managers.",
      "Mentor junior developers on React state management, responsive design and coding practices through code reviews.",
    ],
    tools: ["React.js", "Mantine", "Material UI", "Figma"],
  },
  {
    role: "UI Developer",
    company: "Nimblechapps Pvt. Ltd.",
    dates: "Mar 2024 – Sep 2024",
    location: "Ahmedabad",
    points: [
      "Built 10+ responsive interfaces from Figma designs using React and Tailwind CSS, with an emphasis on reusable components.",
      "Improved frontend performance with lazy loading, code splitting and image optimization.",
      "Integrated RESTful APIs for real-time data visualizations in client-facing applications.",
      "Tested across browsers and across mobile, tablet and desktop to catch UI issues before release.",
    ],
    tools: ["React.js", "Tailwind CSS", "Figma", "REST APIs"],
  },
  {
    role: "Web Designer",
    company: "Equitysoft Technologies Pvt. Ltd.",
    dates: "Nov 2022 – Mar 2024",
    location: "Ahmedabad",
    points: [
      "Designed wireframes, mockups and prototypes for client websites and apps in Figma and Adobe XD.",
      "Built responsive websites using HTML5, CSS3, JavaScript and Bootstrap, following WCAG accessibility standards.",
      "Assisted with legacy website migrations to React to improve maintainability and page load speed.",
      "Created UI assets in Photoshop and Illustrator and resolved production UI issues using Git and GitHub in Agile sprints.",
    ],
    tools: ["Figma", "Adobe XD", "Bootstrap", "JavaScript", "React.js", "Git"],
  },
];

export const skills = [
  { key: "code", title: "Frontend", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "React.js", "Next.js", "Vue.js"] },
  { key: "layers", title: "UI libraries & styling", items: ["Tailwind CSS", "shadcn/ui", "Material UI (MUI)", "Mantine", "Bootstrap"] },
  { key: "design", title: "Design", items: ["Figma", "Adobe XD", "Adobe Photoshop", "Adobe Illustrator", "Wireframing", "Prototyping", "Design systems"] },
  { key: "practice", title: "Engineering practices", items: ["Responsive design", "Figma-to-code", "RESTful API integration", "Web accessibility (WCAG)", "Cross-browser testing", "Performance optimization", "Lazy loading", "Code splitting"] },
  { key: "tools", title: "Development tools", items: ["Git", "GitHub", "Chrome DevTools", "Agile/Scrum"] },
] as const;

export interface Work {
  title: string;
  company: string;
  description: string;
  stack: string[];
  visual: "dashboard" | "library" | "responsive";
}

export const work: Work[] = [
  {
    title: "Admin dashboards",
    company: "Devine Globe Technologies",
    description: "Led the frontend team building admin dashboards for AI-powered SaaS products. The work reduced client data-entry time by 30%.",
    stack: ["React.js", "Mantine"],
    visual: "dashboard",
  },
  {
    title: "Reusable UI library",
    company: "Devine Globe Technologies",
    description: "Built a shared MUI library used across multiple projects to keep branding consistent and speed up development of new screens.",
    stack: ["Material UI (MUI)"],
    visual: "library",
  },
  {
    title: "Responsive interfaces",
    company: "Nimblechapps Pvt. Ltd.",
    description: "Translated Figma designs into 10+ responsive interfaces with reusable components, and integrated RESTful APIs for real-time data visualization.",
    stack: ["React.js", "Tailwind CSS", "Figma", "REST APIs"],
    visual: "responsive",
  },
];
