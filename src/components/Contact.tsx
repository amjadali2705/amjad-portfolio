
import { Mail, ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let's Connect
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
            I'm always interested in connecting with fellow developers,
            discussing backend engineering, and exploring new opportunities.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Email */}
          <a
            href="mailto:amjadmuz27@gmail.com"
            className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/40"
          >
            <div className="rounded-lg bg-emerald-400/10 p-4 text-emerald-400">
              <Mail size={24} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-white">Email</h3>
              <p className="mt-1 text-sm text-zinc-400">
                amjadmuz27@gmail.com
              </p>
            </div>

            <ArrowUpRight className="text-zinc-500 transition group-hover:text-emerald-400" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/md-amjad-ali-7740a01b6/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/40"
          >
            <div className="rounded-lg bg-emerald-400/10 p-4 text-emerald-400">
              <FaLinkedin size={24} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-white">LinkedIn</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Connect with me professionally
              </p>
            </div>

            <ArrowUpRight className="text-zinc-500 transition group-hover:text-emerald-400" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/amjadali2705"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/40"
          >
            <div className="rounded-lg bg-emerald-400/10 p-4 text-emerald-400">
              <FaGithub size={24} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-white">GitHub</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Explore my code and projects
              </p>
            </div>

            <ArrowUpRight className="text-zinc-500 transition group-hover:text-emerald-400" />
          </a>

        </div>
      </div>
    </section>
  )
}
