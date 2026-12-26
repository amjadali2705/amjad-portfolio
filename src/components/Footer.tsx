
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">

        <a href="#" className="text-xl font-bold text-white">
          Amjad<span className="text-emerald-400">.</span>
        </a>

        <p className="text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} Md Amjad Ali. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/amjadali2705"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition hover:text-emerald-400"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/md-amjad-ali-7740a01b6/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition hover:text-emerald-400"
          >
            <FaLinkedin size={20} />
          </a>
        </div>

      </div>
    </footer>
  )
}
