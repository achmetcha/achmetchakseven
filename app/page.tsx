import { BlogPosts } from '@/app/components/posts'
import { Database, Code, Server, GraduationCap, Cpu, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { DigitRecognizer } from '@/app/components/digit-recognizer'

export default function Page() {
  return (
    <section className="w-full">

      {/* --- OBERER BEREICH: PROFIL & PROJEKTE --- */}
      <div className="mb-12 grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-x-10 md:px-5 lg:gap-x-14 lg:px-8">

        {/* --- LINKE SPALTE (Profil) --- */}
        <div className="flex flex-col gap-5 py-2 md:h-full md:gap-4">

          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-[var(--accent-soft)] ring-1 ring-[var(--line)] sm:h-36 sm:w-36">
            <Image
              src="/image.jpg"
              alt="Achmet Chakseven"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 640px) 96px, 144px"
            />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Achmet Chakseven
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
              Informatikstudent & Software-Entwickler aus Nürnberg.
            </p>
          </div>

          <a href="https://sunescape.chakseven.com" target="_blank" rel="noopener noreferrer" className="group flex min-h-20 items-center gap-4 rounded-lg border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-3 transition-colors hover:border-[var(--accent)] md:hidden">
            <Image src="/sunescape-logo.svg" alt="" width={48} height={48} className="h-11 w-11 shrink-0 rounded-full bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]/25" />
            <span className="min-w-0 flex-1 text-sm leading-snug text-[var(--ink)]">
              <strong className="block font-semibold">Graues Wetter?</strong>
              <span className="mt-1 block text-[var(--muted)]">Schau mal bei Sunescape vorbei.</span>
            </span>
            <ExternalLink className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>

          <div className="space-y-3 leading-relaxed text-[var(--muted)]">
            <p>
              Ich verbinde akademische Tiefe mit praktischer Entwicklung.
              Während mein Studium an der FAU mir das Fundament in Mathe und Algorithmen gibt,
              baue ich in meiner Freizeit echte Lösungen.
            </p>
            <p>
              Mein Fokus: Data Science, Softwareentwicklung und moderne Web-Apps, die funktionieren.
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-4">
            <div className="flex items-center text-sm text-[var(--muted)]">
                <GraduationCap className="w-4 h-4 mr-3 flex-shrink-0" />
                <span>B.Sc. Informatik (FAU)</span>
            </div>
            <div className="flex items-center text-sm text-[var(--muted)]">
                <Cpu className="w-4 h-4 mr-3 flex-shrink-0 text-[var(--accent)]" />
                <span className="font-semibold text-[var(--accent)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">Data Science, Software Engineering und Fullstack</span>
            </div>
          </div>

          <section aria-labelledby="blog-updates-heading" className="mt-3 border-t border-[var(--line)] pt-4">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 id="blog-updates-heading" className="text-xl font-bold tracking-tight text-[var(--ink)]">Blog & Updates</h2>
              <Link href="/blog" className="inline-flex min-h-11 shrink-0 items-center text-sm text-[var(--accent)] underline underline-offset-4 hover:no-underline">Alle Beiträge</Link>
            </div>
            <BlogPosts preview />
          </section>
        </div>


        {/* --- RECHTE SPALTE (Projekt & Demo) --- */}
        <div className="flex flex-col gap-6 py-2 md:h-full">

          <section aria-labelledby="sunescape-heading" className="hidden py-1 md:block">
            <a href="https://sunescape.chakseven.com" target="_blank" rel="noopener noreferrer" className="group flex min-h-20 items-center gap-4 sm:gap-5">
              <Image src="/sunescape-logo.svg" alt="" width={64} height={64} priority className="h-14 w-14 shrink-0 rounded-full bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]/25 sm:h-16 sm:w-16" />
              <div className="min-w-0 flex-1">
                <h2 id="sunescape-heading" className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">Sunescape</h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Graues Wetter? Finde sonnigere Ziele für deinen nächsten Ausflug.</p>
              </div>
              <span className="hidden shrink-0 text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4 group-hover:no-underline sm:inline">App öffnen</span>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--accent)] sm:hidden" aria-hidden="true" />
            </a>
            <p className="ml-[4.5rem] mt-1 text-sm leading-relaxed text-[var(--muted)] sm:ml-[5.25rem]">Wetter, Autofahrzeit und passende Tage auf einer Karte vergleichen.</p>
            <Link href="/blog/sunescape-launch" className="ml-[4.5rem] mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] underline underline-offset-4 hover:no-underline sm:ml-[5.25rem]">Projektbericht und Techstack</Link>
          </section>

          <section aria-labelledby="digit-recognizer-heading">
            <div className="py-3">
              <h2 id="digit-recognizer-heading" className="font-semibold text-[var(--ink)]">Handschriftliche Ziffer erkennen</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">Kleine KI-Demo, läuft direkt im Browser</p>
            </div>
            <div className="pt-3">
              <DigitRecognizer />
            </div>
          </section>

        </div>
      </div>


      {/* --- UNTERER BEREICH: SKILLS (Waagerecht & Kompakt) --- */}
      <div className="w-full border-t border-[var(--line)] pt-8">
        <h2 className="mb-6 text-xl font-bold tracking-tight text-[var(--ink)]">Technische Expertise</h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          <section className="border-t-2 border-[var(--accent)] pt-4">
            <Database className="mb-3 h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mb-2 font-semibold text-[var(--ink)]">Data Science</h3>
            <p className="text-sm leading-relaxed text-[var(--muted)]">Machine Learning, Deep Learning und Analytics.</p>
            <p className="mt-3 text-sm text-[var(--ink)]">PyTorch · Python · Pandas · ONNX</p>
          </section>
          <section className="border-t-2 border-[var(--accent)] pt-4">
            <Code className="mb-3 h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mb-2 font-semibold text-[var(--ink)]">Webentwicklung</h3>
            <p className="text-sm leading-relaxed text-[var(--muted)]">Interaktive Anwendungen und responsive Oberflächen.</p>
            <p className="mt-3 text-sm text-[var(--ink)]">React · Next.js · TypeScript · Tailwind</p>
          </section>
          <section className="border-t-2 border-[var(--accent)] pt-4">
            <Server className="mb-3 h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="mb-2 font-semibold text-[var(--ink)]">Software Engineering</h3>
            <p className="text-sm leading-relaxed text-[var(--muted)]">Algorithmen, Systemarchitektur und Low-Level-Entwicklung.</p>
            <p className="mt-3 text-sm text-[var(--ink)]">Java · C · Python · SQL</p>
          </section>
        </div>
      </div>

    </section>
  )
}
