import oquraaLkImage from "../assets/oquraa-lk.png";
import oquraaCloudImage from "../assets/oquraa-cloud.png";
import resumeUrl from "../assets/AFRAS.pdf?url";

export const profile = {
  name: "Mohamed Afras",
  brand: "AFRAS DEV.",
  title: "Full Stack Developer | HNDIT Undergraduate",
  location: "Mannar, Sri Lanka",
  email: "afras.alimohamed@gmail.com",
  github: "https://github.com/afras-am",
  linkedin: "https://www.linkedin.com/in/afras-am",
  photo: "/images/profile.png",
  resume: resumeUrl,
};

export const skillGroups = [
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { title: "Backend", items: ["Node.js", "Express.js", "PHP"] },
  { title: "Programming", items: ["Java", "C#"] },
  { title: "Databases", items: ["MongoDB", "MySQL"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
];

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github?: string; // leave undefined until the URL is known
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Salon Website",
    category: "HNDIT Final Academic Project",
    description:
      "Developed a dynamic Salon Website as my final academic project using HTML, CSS, and PHP. This project helped strengthen my understanding of frontend development, backend programming, and practical website development.",
    image: "/images/salon.png",
    tech: ["HTML", "CSS", "PHP"],
  },
  {
    number: "02",
    title: "APEX HORIZON – Car Racing Game",
    category: "Game Development",
    description:
      "A browser-based car racing game built with the MERN stack, focused on interactive gameplay, immersive racing experiences, and modern web technologies.",
    image: "/images/apex-horizon.jpg",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    github: "https://github.com/afras-am/Apex-Horizon-Car-Game",
  },
  {
    number: "03",
    title: "Oquraa Cloud Website",
    category: "Cloud Services Website",
    description:
      "A modern cloud services website for Oquraa Cloud, built with React.js. Features a sleek dark design with service showcases, uptime highlights, and a quote request flow.",
    image: oquraaCloudImage,
    tech: ["React.js"],
  },
  {
    number: "04",
    title: "oQuraa.lk",
    category: "Latest Project",
    description:
      "An IT and digital solutions website built with React and Vite, showcasing computer hardware, software development, cloud solutions, and IT support services in a bold black-and-yellow design.",
    image: oquraaLkImage,
    tech: ["React.js", "Vite"],
  },
];

export const education = [
  {
    title: "Higher National Diploma in Information Technology (HNDIT)",
    place: "Sri Lanka Institute of Advanced Technological Education (SLIATE) · Mannar, Sri Lanka",
    meta: "Currently Pursuing",
  },
];

export const softSkills = [
  "Problem Solving",
  "Teamwork",
  "Communication",
  "Time Management",
  "Adaptability",
  "Quick Learning",
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  sector?: string;
  image?: string;
  verifyUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Tertiary Education through Career Guidance",
    issuer:
      "Ministry of Education · National Institute of Education · Tertiary & Vocational Education Commission",
    date: "05 Mar 2024 – 03 May 2024",
    sector: "Law, Public Safety and Security Sector",
  },
];
