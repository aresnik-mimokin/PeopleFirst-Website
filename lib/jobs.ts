import type { Locale } from '@/lib/i18n-context'

/**
 * Open roles shown in /jobs ("Job Match").
 *
 * To add a role: copy one entry, change its slug and texts (en + es).
 * To close a role: delete its entry. Its page, listing card and sitemap URL go with it.
 * Clients are confidential: never name them here. This repository is public.
 */
type Localized<T> = Record<Locale, T>

interface JobText {
  location: string
  /** Extra detail on when the role is remote and when it is hybrid. */
  workplaceNote?: string
  summary: string
  company: string
  role: string
  /** Areas the person could join, when that is decided during the process. */
  areas?: string[]
  responsibilities: string[]
  requirements: string[]
  niceToHave?: string[]
  benefits?: string[]
}

export interface Job {
  slug: string
  title: string
  /** 'flexible': hybrid in the cities listed in `places`, remote in the rest of those countries. */
  workplace: 'remote' | 'hybrid' | 'flexible'
  /** YYYY-MM-DD, the day the role was published on this site. */
  datePosted: string
  /** Used for Google's job search data. `city` is optional. */
  places: { city?: string; country: string; countryName: string }[]
  text: Localized<JobText>
}

const company: Localized<string> = {
  en: 'A global fintech that processes payments for major international brands.',
  es: 'Una fintech global que procesa pagos para grandes marcas internacionales.',
}

const latamHubs = [
  { city: 'Buenos Aires', country: 'AR', countryName: 'Argentina' },
  { city: 'São Paulo', country: 'BR', countryName: 'Brazil' },
  { city: 'Montevideo', country: 'UY', countryName: 'Uruguay' },
]

export const jobs: Job[] = [
  {
    slug: 'staff-ai-engineer-ai-labs',
    title: 'Staff AI Engineer - AI Labs',
    workplace: 'flexible',
    datePosted: '2026-12-15',
    places: latamHubs,
    text: {
      en: {
        location: 'Argentina, Brazil or Uruguay',
        workplaceNote:
          'Hybrid if you live in Buenos Aires, São Paulo or Montevideo. Remote if you live anywhere else in those countries.',
        summary: 'Test new AI models and tools, and decide which ones are worth adopting.',
        company: company.en,
        role: "New AI models and tools launch every week. You'll work out which ones deserve a place in the company. You'll join its AI Lab, run the experiments and make the call: adopt, watch or avoid. Other teams own the long-term production systems.",
        responsibilities: [
          'Benchmark LLMs, vector databases, orchestration frameworks and copilots.',
          'Compare vendor and open-source options on quality, cost, latency, security and integration effort.',
          'Build evaluation environments and tooling, including regression tracking.',
          'Write short decision memos with a clear recommendation.',
          'Prepare playbooks and hand validated technologies to production teams.',
          'Document risks with Security, Legal and Compliance.',
          'Mentor engineers and take part in technical hiring.',
        ],
        requirements: [
          '8+ years in software engineering, including 3+ hands-on with LLMs and AI tooling.',
          'Strong experience with distributed and event-driven systems.',
          'Proficiency in LangChain, LangGraph or similar.',
          'Solid AWS knowledge.',
          'A track record of benchmarking AI models under real constraints.',
          'The ability to explain technical results to non-specialists and influence without authority.',
          'Autonomy: the team has no embedded PMs.',
          'Advanced English, written and spoken.',
        ],
        benefits: [
          'Flexible hours.',
          'Access to frontier models.',
          'Learning programs and language classes.',
          'A monthly social budget.',
          'Country-specific benefits.',
        ],
      },
      es: {
        location: 'Argentina, Brasil o Uruguay',
        workplaceNote:
          'Híbrido si vivís en Buenos Aires, São Paulo o Montevideo. Remoto si vivís en cualquier otro lugar de esos países.',
        summary: 'Probá nuevos modelos y herramientas de IA, y definí cuáles vale la pena adoptar.',
        company: company.es,
        role: 'Todas las semanas salen modelos y herramientas de IA. Vas a definir cuáles merecen un lugar en la empresa. Te sumás a su AI Lab, hacés los experimentos y recomendás: adoptar, observar o descartar. Otros equipos se ocupan de los sistemas productivos a largo plazo.',
        responsibilities: [
          'Evaluar con benchmarks LLMs, bases vectoriales, frameworks de orquestación y copilots.',
          'Comparar opciones comerciales y open source en calidad, costo, latencia, seguridad y esfuerzo de integración.',
          'Crear entornos y herramientas de evaluación, con seguimiento de regresiones.',
          'Escribir memos breves con una recomendación clara.',
          'Preparar playbooks y entregar las tecnologías validadas a los equipos de producción.',
          'Documentar riesgos con Seguridad, Legales y Compliance.',
          'Mentorear a ingenieros y participar en la contratación técnica.',
        ],
        requirements: [
          '8+ años en ingeniería de software, con 3+ de trabajo práctico con LLMs y herramientas de IA.',
          'Experiencia sólida en sistemas distribuidos y orientados a eventos.',
          'Dominio de LangChain, LangGraph o similares.',
          'Buen conocimiento de AWS.',
          'Experiencia comparando modelos de IA en condiciones reales.',
          'Capacidad para explicar resultados a públicos no técnicos e influir sin autoridad formal.',
          'Autonomía: el equipo no tiene PMs asignados.',
          'Inglés avanzado, oral y escrito.',
        ],
        benefits: [
          'Horarios flexibles.',
          'Acceso a modelos de frontera.',
          'Programas de aprendizaje y clases de idiomas.',
          'Presupuesto social mensual.',
          'Beneficios según el país.',
        ],
      },
    },
  },
  {
    slug: 'staff-ai-engineer-r-and-d',
    title: 'Staff AI Engineer, R&D',
    workplace: 'hybrid',
    datePosted: '2026-12-15',
    places: latamHubs,
    text: {
      en: {
        location: 'Buenos Aires, São Paulo or Montevideo',
        summary: 'Set the technical direction for AI agents and LLM systems that run in production.',
        company: company.en,
        role: "You'll set the technical direction for AI agents and LLM systems that run in production, in a regulated environment. It's an individual contributor role with no direct reports, but you'll lead key initiatives from definition to delivery.",
        areas: [
          'AI-native software delivery: agents for planning, coding, review, testing and incident response.',
          'Business automation: a self-service platform with human review and full traceability.',
          'AI platform: LLM access and routing, secure integrations and reusable agent components.',
        ],
        responsibilities: [
          'Lead AI initiatives through to measurable results in production.',
          'Design agentic workflows, retrieval, tool use and orchestration.',
          'Set architecture patterns and standards, including for work done by coding agents.',
          'Define how AI quality is evaluated before and after release.',
          'Improve reliability, observability and cost.',
          'Build permissions, guardrails, audit trails and human checkpoints into agents.',
          'Mentor engineers and tech leads.',
        ],
        requirements: [
          '8+ years in software engineering, with significant senior or Staff-level experience.',
          '2+ years building and operating LLM-based systems, ideally in production.',
          'Experience designing agentic or multi-step AI systems.',
          'Strong distributed systems, architecture and cloud foundations, preferably AWS.',
          'Experience with observability, testing, evaluation and CI/CD.',
          'Daily hands-on use of coding agents, and the judgment to challenge their output.',
          'Experience leading multi-team initiatives and working directly with business stakeholders.',
          'Advanced English, written and spoken.',
        ],
        niceToHave: [
          'LangChain, LangGraph, Claude Agent SDK or MCP.',
          'Kubernetes.',
          'LLM gateways and model routing.',
          'Machine learning or applied research.',
          'Experience in regulated industries.',
        ],
      },
      es: {
        location: 'Buenos Aires, São Paulo o Montevideo',
        summary: 'Marcá la dirección técnica de agentes de IA y sistemas con LLMs en producción.',
        company: company.es,
        role: 'Vas a marcar la dirección técnica de agentes de IA y sistemas basados en LLMs que funcionan en producción, en un entorno regulado. Es un rol de contribución individual, sin gente a cargo, pero vas a liderar iniciativas clave desde la definición hasta la entrega.',
        areas: [
          'Desarrollo de software con IA: agentes para planificación, código, revisión, testing y respuesta a incidentes.',
          'Automatización de negocio: una plataforma de autoservicio con revisión humana y trazabilidad completa.',
          'Plataforma de IA: acceso y ruteo de LLMs, integraciones seguras y componentes de agentes reutilizables.',
        ],
        responsibilities: [
          'Liderar iniciativas de IA hasta lograr resultados medibles en producción.',
          'Diseñar flujos de agentes, retrieval, uso de herramientas y orquestación.',
          'Definir patrones y estándares de arquitectura, también para el trabajo hecho con agentes de código.',
          'Definir cómo se evalúa la calidad de la IA antes y después de cada lanzamiento.',
          'Mejorar la confiabilidad, la observabilidad y los costos.',
          'Incorporar permisos, guardrails, auditoría y controles humanos en los agentes.',
          'Mentorear a ingenieros y tech leads.',
        ],
        requirements: [
          '8+ años en ingeniería de software, con experiencia significativa en nivel senior o Staff.',
          '2+ años construyendo y operando sistemas basados en LLMs, idealmente en producción.',
          'Experiencia diseñando sistemas de IA con agentes o de varios pasos.',
          'Bases sólidas en sistemas distribuidos, arquitectura y cloud, preferentemente AWS.',
          'Experiencia en observabilidad, testing, evaluación y CI/CD.',
          'Uso diario de agentes de código, con criterio para cuestionar sus resultados.',
          'Experiencia liderando iniciativas entre varios equipos y trabajando directamente con el negocio.',
          'Inglés avanzado, oral y escrito.',
        ],
        niceToHave: [
          'LangChain, LangGraph, Claude Agent SDK o MCP.',
          'Kubernetes.',
          'Gateways y ruteo de LLMs.',
          'Machine learning o investigación aplicada.',
          'Experiencia en industrias reguladas.',
        ],
      },
    },
  },
  {
    slug: 'staff-engineer-java',
    title: 'Staff Engineer - Java',
    workplace: 'hybrid',
    datePosted: '2026-12-15',
    places: latamHubs,
    text: {
      en: {
        location: 'Buenos Aires, São Paulo or Montevideo',
        summary: 'Design the systems that route payments, stop fraud and flag anomalies early.',
        company: company.en,
        role: "You'll design the systems that decide how each payment is routed, detect fraud in real time and flag anomalies early. The goal: more approved payments, with fraud and costs under control.",
        responsibilities: [
          'Lead the architecture of scalable, high-performance Java systems.',
          'Turn product and business goals into technical solutions.',
          'Build and evolve payment routing, fraud prevention and anomaly detection.',
          'Optimize code, database queries and resource use.',
          'Run performance tests, find bottlenecks and report recommendations.',
          'Review code and keep quality high.',
        ],
        requirements: [
          "A bachelor's degree in software engineering or computer science.",
          '7+ years of professional Java experience.',
          'Strong software architecture, object-oriented design and design patterns.',
          'Experience with Spring and Hibernate.',
          'Experience designing event-driven architectures.',
          'Experience monitoring production with tools such as Datadog, New Relic, Grafana or ELK.',
          'Strong project management, problem-solving and teamwork skills.',
          'Advanced English, written and spoken.',
        ],
        niceToHave: ['AWS or GCP.'],
        benefits: [
          'Flexible hours.',
          'Up to 3 months a year working while traveling.',
          'A referral bonus.',
          'Country-specific benefits.',
        ],
      },
      es: {
        location: 'Buenos Aires, São Paulo o Montevideo',
        summary: 'Diseñá los sistemas que rutean pagos, frenan el fraude y detectan anomalías a tiempo.',
        company: company.es,
        role: 'Vas a diseñar los sistemas que deciden por dónde va cada pago, detectan fraude en tiempo real y alertan anomalías a tiempo. El objetivo: más pagos aprobados, con el fraude y los costos bajo control.',
        responsibilities: [
          'Liderar la arquitectura de sistemas Java escalables y de alto rendimiento.',
          'Convertir objetivos de producto y negocio en soluciones técnicas.',
          'Construir y mejorar el ruteo de pagos, la prevención de fraude y la detección de anomalías.',
          'Optimizar código, consultas a bases de datos y uso de recursos.',
          'Hacer pruebas de rendimiento, detectar cuellos de botella y presentar recomendaciones.',
          'Revisar código y mantener alta la calidad.',
        ],
        requirements: [
          'Título universitario en ingeniería de software o ciencias de la computación.',
          '7+ años de experiencia profesional en Java.',
          'Dominio de arquitectura de software, diseño orientado a objetos y patrones de diseño.',
          'Experiencia con Spring y Hibernate.',
          'Experiencia diseñando arquitecturas orientadas a eventos.',
          'Experiencia monitoreando producción con herramientas como Datadog, New Relic, Grafana o ELK.',
          'Buena gestión de proyectos, resolución de problemas y trabajo en equipo.',
          'Inglés avanzado, oral y escrito.',
        ],
        niceToHave: ['AWS o GCP.'],
        benefits: [
          'Horarios flexibles.',
          'Hasta 3 meses al año trabajando mientras viajás.',
          'Bono por referidos.',
          'Beneficios según el país.',
        ],
      },
    },
  },
]

export function getJob(slug: string): Job | undefined {
  return jobs.find((job) => job.slug === slug)
}

/** Accepts any LinkedIn URL, with or without https:// and www. Shared by the form and the API. */
export const LINKEDIN_PATTERN = /^(https?:\/\/)?([a-z0-9-]+\.)?linkedin\.com\/\S+$/i

/** CV rules shared by the form and the API. Netlify caps request bodies, so keep this under ~4.5 MB. */
export const CV_MAX_BYTES = 4 * 1024 * 1024
export const CV_EXTENSIONS = ['.pdf', '.doc', '.docx']

export function isAllowedCv(file: { name: string; size: number }): boolean {
  const name = file.name.toLowerCase()
  return (
    file.size > 0 && file.size <= CV_MAX_BYTES && CV_EXTENSIONS.some((ext) => name.endsWith(ext))
  )
}
