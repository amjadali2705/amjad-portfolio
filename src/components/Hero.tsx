import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      {/* Background effects */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          {/* Availability badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-sm text-emerald-400">
              Associate Software Developer
            </span>
          </div>

          {/* Introduction */}
          <p className="mb-4 text-lg text-zinc-400">Hello, I'm</p>

          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
            Md Amjad
            <br />
            <span className="text-emerald-400">Ali.</span>
          </h1>

          {/* Professional title */}
          <h2 className="mt-8 text-2xl font-semibold text-zinc-300 sm:text-3xl">
            Building reliable backend systems at scale.
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            Software developer focused on Golang, distributed systems,
            blockchain technology, and digital payment platforms. I enjoy
            building reliable backend services and solving complex engineering
            problems.
          </p>

          {/* Action buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-black transition hover:bg-emerald-300"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              Contact Me
            </a>
            <a
              href="/Amjad-Ali-Resume.pdf"
              download="Md-Amjad-Ali-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 px-6 py-3 font-semibold text-emerald-400 transition hover:bg-emerald-400/10"
            >
              Download Resume
            </a>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-6">
            <a
              href="https://github.com/amjadali2705"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 transition hover:text-emerald-400"
              aria-label="GitHub"
            >
              <SiGithub size={23} />
            </a>

            <a
              href="https://www.linkedin.com/in/md-amjad-ali-7740a01b6/"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 transition hover:text-emerald-400"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={23} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="absolute -bottom-24 left-0 hidden items-center gap-2 text-sm text-zinc-500 transition hover:text-emerald-400 md:flex"
        >
          <ArrowDown size={16} />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
