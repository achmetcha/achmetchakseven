import { BlogPosts } from '@/app/components/posts'

export const metadata = {
  title: 'Blog',
  description: 'Lies meinen Blog',
}

export default function Page() {
  return (
    <section>
      <header className="mb-8 max-w-2xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Gedanken & Projekte</p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">Blog & Updates</h1>
        <p className="mt-3 leading-relaxed text-[var(--muted)]">Einblicke in Software, Data Science und die Projekte, die ich baue.</p>
      </header>
      <div className="max-w-3xl">
        <BlogPosts />
      </div>
    </section>
  )
}
