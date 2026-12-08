import { FaReact, FaJs, FaVuejs, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaAws, FaFigma } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiPostgresql, SiMongodb, SiExpress, SiSocketdotio, SiD3, SiTestinglibrary, 
  SiJest, SiJira, SiNextdotjs, SiPostman, SiFastapi, SiMysql, SiDotnet, SiClaude , /*SiOpenai,*/ SiOpencode, 
  SiGooglegemini } from "react-icons/si";
import { SiOpenai } from "react-icons-old/si";

export const personalInfo = {
  name: "Damián",
  role: "Solutions Architect | Full-Stack Developer",
  description: `Construyo soluciones que ayuden a los personas a realizar sus ideas y cumplir sus necesidades, aportando experiencia, innovación y calidad..
  Profesional con amplia experiencia en desarrollo y arquitectura de software y liderazgo de equipos. Especializado en gestión de proyectos tecnológicos, metodologías ágiles y desarrollo de soluciones escalables. 
  Orientado a la mejora continua, innovación e implementación de soluciones prácticas utilizando tecnologías modernas e iniciativas basadas en IA.`,
  github: "https://github.com/DamianCosmelli",

  linkedin: "https://www.linkedin.com/in/damiancosmelli/",
  location: "Buenos Aires, Argentina",
  image: "/images/profile.png",
};

export const aboutContent = {
  title: "Sobre mí trayectoria",
  content: `Soy un desarrollador passionado por crear soluciones que marquen la diferencia. 
    Con experiencia en el desarrollo de ideas desde el inicio hasta la implementación. `,
  timeline: [
    {
      year: "2023 - Actual",
      title: "Arquitecto de Soluciones",
      company: "",
      description: "Desarrollo de aplicaciones web modernas con React y Node.js",
    },
    {
      year: "2018 - 2023",
      title: "Desarrollador Full-Stack",
      company: "Empresa Anterior",
      description: "Implementación de interfaces de usuario responsivas y accesibles",
    },
    {
      year: "2013 - 2018",
      title: "Especialista Testing y QA",
      company: "Primera Empresa",
      description: "Aprendizaje y desarrollo de proyectos web con HTML, CSS y JavaScript",
    },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Plataforma de comercio electrónico con panel de administración, pasarela de pagos y gestión de inventario.",
    tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    demo: "http://demo.com",
    repo: "https://github.com",
    image: "/images/project-1.jpg",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Aplicación de gestión de tareas con Kanban board, colaboración en tiempo real y notificaciones.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    demo: "https://demo.com",
    repo: "https://github.com",
    image: "/images/project-2.jpg",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Dashboard de clima con visualizaciones interactivas, previsiones de 7 días y alertas personalizadas.",
    tech: ["Vue.js", "D3.js", "JavaScript"],
    demo: "https://demo.com",
    repo: "https://github.com",
    image: "/images/project-3.jpg",
  },
];

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Express", ".NET", "PostgreSQL", "MySQL", "Python","FastAPI"],
  tools: ["Git", "Docker", "AWS", "Figma","CI/CD", "Testing", "Jira", "Postman"],
  ia: ["Claude", "OpenAI", "OpenCode", "Gemini"],
};

export const skillIcons: Record<string, React.ReactNode> = {
  "React": <FaReact className="w-4 h-4" />,
  "Next.js": <SiNextdotjs className="w-4 h-4" />,
  "TypeScript": <SiTypescript className="w-4 h-4" />,
  "JavaScript": <FaJs className="w-4 h-4" />,
  "Vue.js": <FaVuejs className="w-4 h-4" />,
  "Node.js": <FaNodeJs className="w-4 h-4" />,
  "Express": <SiExpress className="w-4 h-4" />,
  "PostgreSQL": <SiPostgresql className="w-4 h-4" />,
  "MySQL": <SiMysql className="w-4 h-4" />,
  "MongoDB": <SiMongodb className="w-4 h-4" />,
  "Python": <FaPython className="w-4 h-4" />,
  "Tailwind": <SiTailwindcss className="w-4 h-4" />,
  "Tailwind CSS": <SiTailwindcss className="w-4 h-4" />,
  "Docker": <FaDocker className="w-4 h-4" />,
  "AWS": <FaAws className="w-4 h-4" />,
  "Figma": <FaFigma className="w-4 h-4" />,
  "Git": <FaGitAlt className="w-4 h-4" />,
  "Claude": <SiClaude className="w-4 h-4" />,
  "OpenAI": <SiOpenai className="w-4 h-4" />,
  "OpenCode": <SiOpencode className="w-4 h-4" />,
  "Gemini": <SiGooglegemini className="w-4 h-4" />,
  "Socket.io": <SiSocketdotio className="w-4 h-4" />,
  "D3.js": <SiD3 className="w-4 h-4" />,
  "Testing": <SiTestinglibrary className="w-4 h-4" />,
  "Jest": <SiJest className="w-4 h-4" />,
  "CI/CD": <FaGitAlt className="w-4 h-4" />,
  "Jira": <SiJira className="w-4 h-4" />,
  "Postman": <SiPostman className="w-4 h-4" />,
  "FastAPI": <SiFastapi className="w-4 h-4" />,
  ".NET": <SiDotnet className="w-4 h-4" />,

};

export const contactContent = {
  title: "Contacto",
  subtitle: "¿Tienes un proyecto en mente? ¡Hablemos!",
};