
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'AwaazSaathi',
    category: 'Full-Stack Development',
    description:
      'An individually developed, voice-first bookkeeping application designed for small businesses in India. It enables users to record sales and purchases through Hindi and English voice input, manage transactions, and generate daily business reports.',
    technologies: [
      'Golang',
      'Gin',
      'React',
      'SQLite',
      'Web Speech API',
      'Docker',
      'Nginx',
    ],
    github: 'https://github.com/amjadali2705/AwaazSaathi',
  },
  {
    title: 'Healthcare Network',
    category: 'Blockchain & Healthcare',
    description:
      'A permissioned healthcare network built with Hyperledger Fabric, connecting hospitals, patients, and insurance providers. Implemented Go-based smart contracts for patient records, insurance policies, and claim processing, with private data transactions and blockchain event handling.',
    technologies: [
      'Golang',
      'Hyperledger Fabric',
      'Fabric CA',
      'Docker',
      'Docker Compose',
      'gRPC',
      'TLS',
    ],
    github:
      'https://github.com/amjadali2705/CHF_Healthcare_Project/tree/main/MdAmjadAli_Healthcare',
  },
  {
    title: 'Task Manager – Microservices',
    category: 'Backend Development',
    description:
      'Contributed to a task management application built with a microservices architecture, featuring authentication, task management, and containerized backend services.',
    technologies: [
      'Golang',
      'Gin',
      'MySQL',
      'Docker',
      'NGINX',
      'JWT',
    ],
    github: '',
  },
  {
    title: 'Blockchain & Digital Payments',
    category: 'Professional Experience',
    description:
      'Professional experience contributing to blockchain-based solutions and backend systems for digital payment platforms, with a focus on reliable transaction processing and distributed systems.',
    technologies: [
      'Golang',
      'Hyperledger Fabric',
      'Chaincode',
      'Distributed Systems',
    ],
    github: '',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            My Work
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            A selection of projects and engineering work focused on
            backend development, blockchain, distributed systems,
            and practical software solutions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-white/[0.04]"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs font-medium text-emerald-400">
                  {project.category}
                </span>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="text-zinc-500 transition hover:text-emerald-400"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                )}
              </div>

              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>

              <p className="mt-4 min-h-24 text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition hover:text-emerald-300"
                >
                  View on GitHub
                  <ArrowUpRight size={16} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
