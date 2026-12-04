import Link from 'next/link'
import { formatDate, getBlogPosts } from '@/app/blog/utils'

export function BlogPosts({ preview = false }: { preview?: boolean }) {
  let allBlogs = getBlogPosts()

  return (
    <div>
      {allBlogs
        .sort((a, b) => {
          if (
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1
          }
          return 1
        })
        .slice(0, preview ? 4 : undefined)
        .map((post, index) => {
          const blurred = preview && index >= 3
          const content = (
            <div className="flex w-full min-w-0 flex-col gap-1 sm:flex-1 sm:flex-row sm:items-center sm:gap-4">
              <p className="w-auto shrink-0 text-xs font-medium tabular-nums text-[var(--muted)] sm:w-28">
                {formatDate(post.metadata.publishedAt, false)}
              </p>
              <p className="truncate font-medium tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)]">
                {post.metadata.title}
              </p>
            </div>
          )

          const className = `group mb-1 flex min-h-12 flex-col justify-center border-b border-[var(--line)] py-2 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${blurred ? 'relative overflow-hidden select-none' : 'hover:border-[var(--accent)]'}`

          return blurred ? (
            <div key={post.slug} aria-hidden="true" className={className}>
              <div className="blur-[1.5px] opacity-40">{content}</div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--page-bg)] via-[var(--page-bg)]/65 to-transparent" />
            </div>
          ) : (
            <Link key={post.slug} className={className} href={`/blog/${post.slug}`}>
              {content}
              <span className="hidden shrink-0 text-sm text-[var(--muted)] sm:inline" aria-hidden="true">Öffnen</span>
            </Link>
          )
        })}
    </div>
  )
}
