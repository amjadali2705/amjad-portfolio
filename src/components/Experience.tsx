
import { Briefcase, GraduationCap } from 'lucide-react'

const experiences = [
  {
    role: 'Associate Software Developer',
    company: 'National Payments Corporation of India (NPCI)',
    period: 'Oct 2025 – Present',
    type: 'Full-time',
    description: [
      'Developing backend solutions using Golang for digital payment platforms.',
      'Working on distributed systems, transaction processing, and blockchain-based solutions.',
      'Contributing to reliable and scalable backend services and system integrations.',
    ],
    icon: Briefcase,
  },
  {
    role: 'Graduate Engineer Trainee – Golang Developer',
    company: 'National Payments Corporation of India (NPCI)',
    period: 'Oct 2024 – Oct 2025',
    type: 'Full-time',
    description: [
      'Worked on backend development using Golang.',
      'Contributed to blockchain and digital payment technology initiatives.',
      'Gained experience in distributed systems and enterprise application development.',
    ],
    icon: Briefcase,
  },
  {
    role: 'Software Developer Intern',
    company: 'Opensense Labs',
    period: 'Jul 2024 – Oct 2024',
    type: 'Internship',
    description: [
      'Worked on software development tasks and practical engineering assignments.',
      'Gained hands-on experience with application development and collaborative workflows.',
    ],
    icon: Briefcase,
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            My journey
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative ml-3 border-l border-white/10 pl-8">
          {experiences.map((experience, index) => {
            const Icon = experience.icon

            return (
              <div
                key={`${experience.company}-${experience.role}`}
                className={`relative ${
                  index !== experiences.length - 1 ? 'pb-12' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute -left-[43px] flex h-7 w-7 items-center justify-center rounded-full border border-emerald-400/30 bg-[#09090b] text-emerald-400">
                  <Icon size={14} />
                </div>

                {/* Experience card */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/30">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {experience.role}
                      </h3>

                      <p className="mt-1 text-emerald-400">
                        {experience.company}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-sm text-zinc-300">
                        {experience.period}
                      </p>

                      <span className="mt-2 inline-block rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                        {experience.type}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {experience.description.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-7 text-zinc-400"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        {/* Education */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <GraduationCap className="text-emerald-400" size={24} />
            <h3 className="text-2xl font-semibold text-white">
              Education
            </h3>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
            <h4 className="text-lg font-semibold text-white">
              Bachelor of Engineering – Computer Engineering
            </h4>

            <p className="mt-2 text-emerald-400">
              Savitribai Phule Pune University
            </p>

            <p className="mt-2 text-sm text-zinc-400">
              Graduated in 2023
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
