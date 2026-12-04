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
        .map((post, index) => {
          const blurred = preview && index >= 3
          const content = (
            <>
              <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <p className="w-auto shrink-0 text-xs font-medium tabular-nums text-[var(--muted)] sm:w-28">
                  {formatDate(post.metadata.publishedAt, false)}
                </p>
                <p className="truncate font-medium tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {post.metadata.title}
                </p>
              </div>
              <span className="hidden shrink-0 text-sm text-[var(--accent)] sm:inline" aria-hidden="true">Öffnen</span>
            </>
          )

          const className = `group mb-1 flex min-h-14 flex-col justify-center border-b border-[var(--line)] py-3 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${blurred ? 'select-none blur-[2px] opacity-40' : 'hover:border-[var(--accent)]'}`

          return blurred ? (
            <div key={post.slug} aria-hidden="true" className={className}>{content}</div>
          ) : (
            <Link key={post.slug} className={className} href={`/blog/${post.slug}`}>{content}</Link>
          )
        })}
    </div>
  )
}
