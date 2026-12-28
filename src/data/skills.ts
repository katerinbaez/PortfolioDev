export interface Skill { name: string; icon: string }

const dev = (c: string) => `<i class='devicon-${c} colored'></i>`
const img = (src: string, alt: string) => `<img src='${src}' alt='${alt}' class='size-6' />`

export const SKILLS: { category: string; emoji: string; blurb: string; items: Skill[] }[] = [
  {
    category: "Frontend",
    emoji: "🎨",
    blurb: "Interfaces cuidadas, accesibles y con detalle.",
    items: [
      { name: "HTML", icon: dev("html5-plain") },
      { name: "CSS", icon: dev("css3-plain") },
      { name: "JavaScript", icon: dev("javascript-plain") },
      { name: "React", icon: dev("react-original") },
      { name: "Bootstrap", icon: dev("bootstrap-plain") },
      { name: "Astro", icon: img("/favicon.svg", "Astro") },
    ],
  },
  {
    category: "Backend",
    emoji: "⚙️",
    blurb: "APIs, microservicios y datos bien organizados.",
    items: [
      { name: "Node.js", icon: dev("nodejs-plain") },
      { name: "Express", icon: dev("express-original") },
      { name: "Spring Boot", icon: dev("spring-plain") },
      { name: "MongoDB", icon: dev("mongodb-plain") },
      { name: "PostgreSQL", icon: dev("postgresql-plain") },
      { name: "MySQL", icon: dev("mysql-plain") },
    ],
  },
  {
    category: "Móvil & Cloud",
    emoji: "📱",
    blurb: "Apps multiplataforma conectadas en tiempo real.",
    items: [
      { name: "Expo", icon: img("/expo.svg", "Expo") },
      { name: "React Native", icon: dev("react-original") },
      { name: "Firebase", icon: dev("firebase-plain") },
      { name: "Docker", icon: dev("docker-plain") },
    ],
  },
  {
    category: "Flujo & Diseño",
    emoji: "✨",
    blurb: "Del boceto al deploy, con control de versiones y apoyo de IA.",
    items: [
      { name: "Git", icon: dev("git-plain") },
      { name: "GitHub", icon: dev("github-original") },
      { name: "Figma", icon: dev("figma-plain") },
      { name: "Canva", icon: dev("canva-original") },
      {
        name: "Asistentes de IA",
        icon: "<svg viewBox='0 0 24 24' class='size-5' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z'/><path d='M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z'/></svg>",
      },
    ],
  },
]

export const MARQUEE = SKILLS.flatMap((s) => s.items)
