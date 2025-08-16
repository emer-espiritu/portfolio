import {
  Braces,
  CalendarCheck,
  Code,
  Database,
  FileCode,
  FileText,
  GitBranch,
  Github,
  Layers,
  Network,
  Palette,
  Send,
  Server,
  Terminal,
} from "lucide-react";

export const LinkNav = [
  {
    id: 1,
    label: "Inicio",
    href: "#profile",
  },
  {
    id: 2,
    label: "Acerca de",
    href: "#about",
  },
  {
    id: 3,
    label: "Habilidades",
    href: "#skill",
  },
  {
    id: 4,
    label: "Portafolio",
    href: "#portfolio",
  },
  {
    id: 5,
    label: "Contacto",
    href: "#contact",
  },
];

export const SkillData = [
  {
    title: "Desarrollo de frontend",
    skills: [
      { name: "HTML & CSS", level: "Avanzado", icon: FileCode },
      { name: "Tailwind CSS", level: "Avanzado", icon: Palette },
      { name: "JavaScript", level: "Avanzado", icon: Code },
      { name: "TypeScript", level: "Avanzado", icon: Braces },
      { name: "React", level: "Avanzado", icon: Layers },
      { name: "React Native", level: "Intermedio", icon: Layers },
      { name: "Next.js", level: "Intermedio", icon: Layers },
      { name: "Vue.js", level: "Intermedio", icon: Layers },
      { name: "Angular", level: "Basic", icon: Layers },
    ],
  },
  {
    title: "Desarrollo de backend",
    skills: [
      { name: "Node.js", level: "Avanzado", icon: Server },
      { name: "Bun", level: "Intermedio", icon: Server },
      { name: "Express.js", level: "Avanzado", icon: Network },
      { name: "NestJS", level: "Intermedio", icon: Network },
      { name: "Fastify", level: "Intermedio", icon: Network },
      { name: "Prisma", level: "Intermedio", icon: Database },
      { name: "Sequelize", level: "Intermedio", icon: Database },
      { name: "Python", level: "Intermedio", icon: FileText },
      { name: "PHP", level: "Intermedio", icon: FileText },
    ],
  },
  {
    title: "Bases de datos",
    skills: [
      { name: "PostgreSQL", level: "Intermedio", icon: Database },
      { name: "SQL Server", level: "Intermedio", icon: Database },
      { name: "MySQL", level: "Intermedio", icon: Database },
      { name: "SQLite", level: "Intermedio", icon: Database },
      { name: "MongoDB", level: "Intermedio", icon: Database },
    ],
  },
  {
    title: "Herramientas y metodologías",
    skills: [
      { name: "Git", level: "Avanzado", icon: GitBranch },
      { name: "GitHub", level: "Avanzado", icon: Github },
      { name: "Postman", level: "Intermedio", icon: Send },
      { name: "Scrum", level: "Intermedio", icon: CalendarCheck },
      { name: "Kanban", level: "Intermedio", icon: CalendarCheck },
      { name: "Desarrollo Ágil", level: "Intermedio", icon: CalendarCheck },
      { name: "CI/CD", level: "Intermedio", icon: Server },
      { name: "Linux", level: "Intermedio", icon: Terminal },
    ],
  },
];
