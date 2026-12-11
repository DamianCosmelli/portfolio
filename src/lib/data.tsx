import { FaReact, FaJs, FaVuejs, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaAws, FaFigma, FaTerminal } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiPostgresql, SiMongodb, SiExpress, SiSocketdotio, SiD3, 
  SiJest, SiJira, SiNextdotjs, SiPostman, SiFastapi, SiMysql, SiDotnet, SiClaude , SiOpencode, SiPrisma, SiGithubcopilot,
  SiGooglegemini, SiVite, SiOpensourceinitiative , SiGithubactions } from "react-icons/si";
import { SiOpenai } from "react-icons-old/si";
import { DiSqllite } from "react-icons/di";

const basePath = "/portfolio";

export const personalInfo = {
  name: "Damián",
  role: "Solutions Architect | Full-Stack Developer",
  description: `Construyo soluciones que ayuden a los personas a realizar sus ideas y cumplir sus necesidades, aportando experiencia, innovación y calidad..
  Profesional con amplia experiencia en desarrollo y arquitectura de software y liderazgo de equipos. Especializado en gestión de proyectos tecnológicos, metodologías ágiles y desarrollo de soluciones escalables. 
  Orientado a la mejora continua, innovación e implementación de soluciones prácticas utilizando tecnologías modernas e iniciativas basadas en IA.`,
  github: "https://github.com/DamianCosmelli",

  linkedin: "https://www.linkedin.com/in/damiancosmelli/",
  location: "Buenos Aires, Argentina",
  image: `${basePath}/images/profile.png`,
};

export const aboutContent = {
  title: "Sobre mí trayectoria",
  content: `He construido mi experiencia profesional a través de diferentes áreas de IT, desde el aseguramiento de calidad y el desarrollo de software hasta 
            la arquitectura de soluciones y el liderazgo técnico, adquiriendo una visión integral de los proyectos tecnológicos..
            A lo largo de este recorrido, he participado en el diseño, desarrollo y evolución de soluciones tecnológicas para diferentes necesidades y contextos 
            empresariales, contribuyendo a la integración de sistemas, optimización de procesos y mejora continua de productos de software..
            He consolidado una visión que combina tecnología, arquitectura, calidad y gestión, acompañando equipos y proyectos desde el análisis de necesidades 
            hasta la implementación de soluciones. Actualmente, enfoco mi experiencia en la creación de soluciones innovadoras, explorando nuevas tecnologías 
            e iniciativas basadas en inteligencia artificial. `,
  timeline: [
    {
      year: "2022 - Actual",
      title: "Arquitecto de Soluciones",
      company: "",
      description: `Diseño y evolución de arquitecturas de software para soluciones empresariales. Liderazgo técnico, definición de soluciones escalables, 
                    integración de sistemas y desarrollo de aplicaciones modernas. Participación en iniciativas de innovación e implementación de tecnologías 
                    de inteligencia artificial.`,
  },
    {
      year: "2018 - 2022",
      title: "Desarrollador Full-Stack",
      company: "",
      description: `Diseño, desarrollo y mantenimiento de aplicaciones web y soluciones empresariales. Implementación de servicios backend, APIs e interfaces 
                    frontend, integración de sistemas y optimización de aplicaciones utilizando tecnologías modernas.`,
  },
    {
      year: "2013 - 2018",
      title: "Especialista en Testing y QA",
      company: "",
      description: `Participación en procesos de aseguramiento de calidad de software, análisis funcional y testing de aplicaciones. Diseño y ejecución de pruebas, 
                    identificación de defectos y colaboración con equipos de desarrollo para mejorar la calidad de los productos.`,
  },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Anime Web",
    description: `Aplicación web de catalogo de anime: emisiones actuales, temporadas, búsqueda y top ranking. 
                  Construida con Next.js y la API GraphQL de AniList.. Publicada en GitHub Pages mediante GitHub Actions.`,
    tech: ["React","Next.js", "TypeScript", "Tailwind", "Bash","GitHub Actions", "OpenCode"],
    demo: "https://damiancosmelli.github.io/anime-web-next/",
    repo: "https://github.com/DamianCosmelli/anime-web-next",
    images: [
      `${basePath}/images/animeweb/aw0.png`,
      `${basePath}/images/animeweb/aw1.png`,
      `${basePath}/images/animeweb/aw2.png`,
      `${basePath}/images/animeweb/aw3.png`,
      `${basePath}/images/animeweb/aw4.png`,
    ],
  },
  {
    id: 2,
    title: "Clinic Health Manager",
    description: `Plataforma Web para la gestión de clínica médica.. Principales funciones: 
                  gestión de pacientes, reservas de turnos, registro de recepción pacientes, registros de movimientos de caja, 
                  estadisticas de pacientes y turnos.` ,
    tech: ["React","Next.js", "TypeScript", "Tailwind", ".NET", "MySQL", "Bash",  "Docker", "OpenCode", "Copilot"],
    demo: "",
    repo: "https://github.com/DamianCosmelli/clinichm",
    images: [
      `${basePath}/images/chm/chm1.png`,
      `${basePath}/images/chm/chm2.png`,
      `${basePath}/images/chm/chm3.png`,
      `${basePath}/images/chm/chm4.png`,
      `${basePath}/images/chm/chm5.png`,
      `${basePath}/images/chm/chm6.png`,
      `${basePath}/images/chm/chm7.png`,
      `${basePath}/images/chm/chm8.png`,
      `${basePath}/images/chm/chm9.png`,
    ],
  },
  {
    id: 3,
    title: "Tracker de Postulaciones",
    description: `Dashboard para el seguimiento de postulaciones laborales con visualizaciones interactivas y 
                  panel de estadisticas. Soporta importacion de datos desde archivos Excel y manejo de backups 
                  de la base de datos.`,
    tech:  ["React","Next.js", "TypeScript", "Tailwind", "SQLite", "Prisma", "Bash","GitHub Actions", "OpenCode", "Copilot"],
    demo: "https://damiancosmelli.github.io/trackerpos/",
    repo: "https://github.com/DamianCosmelli/trackerpos",
    images: [
      `${basePath}/images/trackerpos/tpos0.png`,
      `${basePath}/images/trackerpos/tpos1.png`,
      `${basePath}/images/trackerpos/tpos2.png`,
      `${basePath}/images/trackerpos/tpos3.png`,
      `${basePath}/images/trackerpos/tpos4.png`,
      `${basePath}/images/trackerpos/tpos5.png`,
      `${basePath}/images/trackerpos/tpos6.png`,
      `${basePath}/images/trackerpos/tpos7.png`,
    ],
  },
  {
    id: 4,
    title: "Document AI Assistant",
    description: `Plataforma de procesamiento y consulta inteligente de documentos mediante IA..
                  Una solución basada en arquitectura RAG que permite procesar documentos, extraer y organizar 
                  su contenido, realizar búsquedas semánticas e híbridas, interactuar mediante lenguaje natural 
                  y generar informes con información contextualizada y referencias a las fuentes.`,
    tech:  ["Python", "FastAPI","PostgreSQL", "Docker", "OpenSource", "OpenCode"],
    demo: "",
    repo: "https://github.com/DamianCosmelli/docasistant",
    images: [
      `${basePath}/images/rag/rag0.png`,
      `${basePath}/images/rag/rag1.png`,
      `${basePath}/images/rag/rag2.png`,
      `${basePath}/images/rag/rag4.png`,
      `${basePath}/images/rag/rag5.png`,
    ],
  },
];

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS"],
  backend: ["Node.js", "Express", ".NET", "PostgreSQL", "MySQL", "Python","FastAPI"],
  tools: ["Git", "Docker", "AWS", "Figma","CI/CD", "GitHub Actions", "Jira", "Postman"],
  ia: ["Claude", "OpenAI", "OpenCode", "Gemini" , "Copilot"],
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
  "Jest": <SiJest className="w-4 h-4" />,
  "CI/CD": <FaGitAlt className="w-4 h-4" />,
  "Jira": <SiJira className="w-4 h-4" />,
  "Postman": <SiPostman className="w-4 h-4" />,
  "FastAPI": <SiFastapi className="w-4 h-4" />,
  ".NET": <SiDotnet className="w-4 h-4" />,
  "Bash": <FaTerminal className="w-4 h-4" />,
  "SQLite": <DiSqllite className="w-4 h-4" />,
  "Prisma": <SiPrisma className="w-4 h-4" />,
  "Copilot": <SiGithubcopilot className="w-4 h-4" />,
  "Vite": <SiVite className="w-4 h-4" />,
  "OpenSource": <SiOpensourceinitiative className="w-4 h-4" />,
  "GitHub Actions": <SiGithubactions className="w-4 h-4" />,
};

export const contactContent = {
  title: "Contacto",
  subtitle: "¿Tienes un proyecto en mente? ¡Hablemos!",
};