
import { Code2, Database, Blocks, Server } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Backend Development',
    description: 'Building backend services and REST APIs using Golang.',
  },
  {
    icon: Server,
    title: 'Distributed Systems',
    description: 'Working with scalable services and transaction processing.',
  },
  {
    icon: Blocks,
    title: 'Blockchain',
    description: 'Experience with Hyperledger Fabric and smart contract development.',
  },
  {
    icon: Database,
    title: 'Data & Integration',
    description: 'Working with databases, messaging systems, and service integrations.',
  },
]

export default function About() {
  return (
    <section id="about" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">

        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            About Me
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2">

          {/* Introduction */}
          <div>
            <h3 className="mb-5 text-2xl font-semibold text-zinc-200">
              Building reliable systems through code.
            </h3>

            <p className="mb-5 leading-8 text-zinc-400">
              I'm an Associate Software Developer at NPCI, focused on
              backend engineering, Golang, distributed systems, and
              blockchain technology.
            </p>

            <p className="mb-5 leading-8 text-zinc-400">
              My experience includes developing backend services,
              working with transaction-processing systems, and exploring
              blockchain-based solutions for digital payments.
            </p>

            <p className="leading-8 text-zinc-400">
              I enjoy understanding complex technical problems and
              building solutions that are reliable, maintainable,
              and scalable.
            </p>
          </div>

          {/* Expertise cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-emerald-400/40"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-emerald-400/10 p-3 text-emerald-400">
                    <Icon size={22} />
                  </div>

                  <h4 className="mb-2 font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-6 text-zinc-400">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
