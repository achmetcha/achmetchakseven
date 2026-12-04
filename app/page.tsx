import { BlogPosts } from '@/app/components/posts'
import { Database, Code, Server, GraduationCap, Cpu, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { DigitRecognizer } from '@/app/components/digit-recognizer'

export default function Page() {
  return (
    <section className="w-full">

      {/* --- OBERER BEREICH: PROFIL & PROJEKTE --- */}
      <div className="mb-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-14">

        {/* --- LINKE SPALTE (Profil) --- */}
        <div className="flex flex-col gap-6 py-2 lg:h-full">

          <div className="flex items-stretch gap-3 sm:gap-4">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-slate-200 ring-1 ring-[var(--line)] sm:h-36 sm:w-36">
                <Image
                  src="/image.jpg"
                  alt="Achmet Chakseven"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 96px, 144px"
                />
            </div>
            <a href="https://sunescape.chakseven.com" target="_blank" rel="noopener noreferrer" className="flex min-h-24 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 transition-colors hover:border-[var(--accent)] sm:gap-3 sm:p-4 lg:hidden">
              <Image src="/sunescape-logo.svg" alt="" width={44} height={44} className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
              <span className="min-w-0 text-sm font-medium leading-snug text-[var(--ink)]">Graues Wetter? Schau mal bei <strong>Sunescape</strong> vorbei.</span>
            </a>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Achmet Chakseven
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
              Informatikstudent & Software-Entwickler aus Nürnberg.
            </p>
          </div>

          <div className="space-y-3 leading-relaxed text-[var(--muted)]">
            <p>
              Ich verbinde akademische Tiefe mit praktischer Entwicklung.
              Während mein Studium an der <strong className="text-[var(--ink)]">FAU</strong> mir das Fundament in Mathe und Algorithmen gibt,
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
                <Cpu className="w-4 h-4 mr-3 flex-shrink-0" />
                <span>Data Science, Front End & Software Engineering</span>
            </div>
          </div>

          <section aria-labelledby="blog-updates-heading" className="mt-4 border-t border-[var(--line)] pt-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 id="blog-updates-heading" className="text-xl font-bold tracking-tight text-[var(--ink)]">Blog & Updates</h2>
              <Link href="/blog" className="inline-flex min-h-11 shrink-0 items-center text-sm text-[var(--accent)] underline underline-offset-4 hover:no-underline">Alle Beiträge</Link>
            </div>
            <BlogPosts preview />
          </section>
        </div>


        {/* --- RECHTE SPALTE (Projekt & Demo) --- */}
        <div className="flex flex-col gap-8 lg:h-full">

          <section aria-labelledby="sunescape-heading" className="hidden border-y border-[var(--line)] py-4 lg:block">
            <a href="https://sunescape.chakseven.com" target="_blank" rel="noopener noreferrer" className="group flex min-h-20 items-center gap-4 sm:gap-5">
              <Image src="/sunescape-logo.svg" alt="" width={64} height={64} priority className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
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

          <section aria-labelledby="digit-recognizer-heading" className="border-b border-[var(--line)] pb-4">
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
