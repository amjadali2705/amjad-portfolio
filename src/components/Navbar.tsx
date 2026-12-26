
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
    { name: 'Certificates', href: '#certificates' },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <a href="#" className="text-xl font-bold tracking-tight text-white">
          Amjad<span className="text-emerald-400">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-400 transition hover:text-emerald-400"
            >
              {link.name}
            </a>
          ))}

          {/* Resume download */}
          <a
            href="/Amjad-Ali-Resume.pdf"
            download="Md-Amjad-Ali-Resume.pdf"
            className="rounded-lg border border-emerald-400/30 px-4 py-2 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/10"
          >
            Resume
          </a>
        </div>

        {/* Desktop social links */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/amjadali2705"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition hover:text-white"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/md-amjad-ali-7740a01b6/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition hover:text-white"
          >
            <FaLinkedin size={19} />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 px-6 py-5 md:hidden">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-zinc-300 transition hover:text-emerald-400"
            >
              {link.name}
            </a>
          ))}

          {/* Mobile resume download */}
          <a
            href="/Amjad-Ali-Resume.pdf"
            download="Md-Amjad-Ali-Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="w-fit rounded-lg border border-emerald-400/30 px-4 py-2 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/10"
          >
            Download Resume
          </a>

          {/* Mobile social links */}
          <div className="flex items-center gap-5 border-t border-white/10 pt-4">
            <a
              href="https://github.com/amjadali2705"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition hover:text-white"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/md-amjad-ali-7740a01b6/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition hover:text-white"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

        </div>
      )}
    </nav>
  )
}
