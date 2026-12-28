export interface Project {
  title: string
  type: "mobile" | "web"
  /** Proyecto hecho en una empresa: se muestra el crédito al equipo y sin enlaces públicos */
  company?: string
  credit?: string
  year?: string
  description: string
  link?: string
  github?: string
  image: string
  tags: string[]
  /** Color de bloque del póster: orquidea | violeta | lima | sol | cielo */
  color: "rosa" | "violeta" | "mango" | "menta" | "cielo"
}

export const PROJECTS: Project[] = [
  {
    title: "Marketplace IMEBU",
    type: "web",
    company: "IMEBU",
    credit: "Desarrollado en equipo en IMEBU, donde participé como desarrolladora.",
    description:
      "Marketplace que conecta a los emprendedores de Bucaramanga con la comunidad: catálogo por categorías, búsqueda de productos y vendedores, carrito y app instalable.",
    image: "/projects/Marketplace.png",
    tags: ["Web", "Emprendimiento local", "PWA"],
    color: "menta",
  },
  {
    title: "Sistema de Inventario IMEBU",
    type: "web",
    company: "IMEBU",
    credit: "Proyecto institucional desarrollado en equipo; aporté en su construcción como parte del equipo de desarrollo.",
    description:
      "Gestión del inventario institucional: activos por categoría, asignaciones a funcionarios, estados (disponible, asignado, en mantenimiento) y dashboard de resumen.",
    image: "/projects/SistemaInventarios.png",
    tags: ["Dashboard", "Gestión de activos"],
    color: "mango",
  },
  {
    title: "EventsBga",
    type: "mobile",
    description:
      "Plataforma móvil que conecta artistas locales con espacios culturales de la ciudad: gestión de perfiles, eventos y espacios para fortalecer la escena cultural.",
    link: "https://drive.google.com/file/d/1uBTASZO8jgfiCtO7iXNd5Oqgk9jdigJU/view?usp=drivesdk",
    github: "https://github.com/katerinbaez/EventsBga",
    image: "/projects/eventsBga.jpg",
    tags: ["React Native", "Expo", "Node.js", "JavaScript"],
    color: "rosa",
  },
  {
    title: "Salones UTS",
    type: "mobile",
    description:
      "App para gestionar los salones de la UTS: el administrador aparta y registra aulas, y estudiantes y profesores consultan disponibilidad al instante.",
    link: "https://www.canva.com/design/DAGsDfIYLXc/aQ6g53vWSWXi2A3b2LXBKQ/view",
    github: "https://github.com/katerinbaez/SalonesUts",
    image: "/projects/SalonesUTS.jpg",
    tags: ["React Native", "Expo", "Firebase"],
    color: "violeta",
  },
  {
    title: "Centro Comercial",
    type: "web",
    description:
      "Gestión integral de un centro comercial con arquitectura de microservicios: tiendas, clientes, ventas y eventos con interfaces intuitivas y seguras.",
    link: "https://centrocomercial.onrender.com",
    github: "https://github.com/katerinbaez/CentroComercial",
    image: "/projects/CComercial.png",
    tags: ["Spring Boot", "MongoDB", "Microservicios"],
    color: "violeta",
  },
  {
    title: "Sistema Saber Pro UTS",
    type: "web",
    description:
      "Administración de las pruebas Saber Pro: usuarios, evaluaciones, resultados y reportes estadísticos en tiempo real.",
    link: "https://proyecto-final-8wv9.onrender.com",
    github: "https://github.com/katerinbaez/SaberPro",
    image: "/projects/sistemaIcfes.png",
    tags: ["Spring MVC", "JPA", "HTML"],
    color: "menta",
  },
  {
    title: "Sistema Médico",
    type: "web",
    description:
      "Gestión hospitalaria con pacientes, agendamiento de citas, historias clínicas y farmacia, en un flujo optimizado para profesionales de la salud.",
    link: "https://sistema-medico.onrender.com",
    github: "https://github.com/katerinbaez/Sistema-Medico",
    image: "/projects/SistemaMedico.png",
    tags: ["Spring Boot", "JPA", "HTML"],
    color: "cielo",
  },
  {
    title: "MongoFútbol",
    type: "web",
    description:
      "Administración de ligas de fútbol: equipos, jugadores, partidos y estadísticas, con dashboard analítico y notificaciones.",
    link: "https://mongofutbol.onrender.com",
    github: "https://github.com/katerinbaez/MongoFutbol",
    image: "/projects/mongoFutbol.png",
    tags: ["Node.js", "MongoDB", "JavaScript"],
    color: "rosa",
  },
]
