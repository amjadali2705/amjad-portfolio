
import { Award, ExternalLink } from 'lucide-react'

const certificates = [
  {
    title: 'Hyperledger Fabric Certification',
    issuer: 'Kerala Blockchain Academy',
    category: 'Blockchain',
    description:
      'Certification demonstrating knowledge of Hyperledger Fabric and enterprise blockchain technology.',
    verificationUrl:
      'https://verify.kba.ai/view/DUK-KBA-CHF-07-2024-007',
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Credentials
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Certifications
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            Professional certifications and credentials that reflect
            my learning and technical expertise.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((certificate) => (
            <article
              key={certificate.title}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition hover:border-emerald-400/30"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
                <Award className="text-emerald-400" size={25} />
              </div>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs font-medium text-emerald-400">
                {certificate.category}
              </span>

              <h3 className="mt-5 text-xl font-semibold text-white">
                {certificate.title}
              </h3>

              <p className="mt-2 text-sm text-zinc-400">
                Issued by {certificate.issuer}
              </p>

              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {certificate.description}
              </p>

              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300"
              >
                View Verified Certificate
                <ExternalLink size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
