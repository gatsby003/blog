import Link from "next/link";
import { formatDate, posts } from "@/lib/posts";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl grow px-6 py-16">
      <header className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">blog</h1>
        <p className="mt-3 text-black/60 dark:text-white/60">
          Notes on building software.
        </p>
      </header>

      <ul className="flex flex-col gap-10">
        {posts.map((post) => (
          <li key={post.slug}>
            <article>
              <time
                dateTime={post.date}
                className="text-sm text-black/50 dark:text-white/50"
              >
                {formatDate(post.date)}
              </time>
              <h2 className="mt-1 text-xl font-medium">
                <Link href={`/posts/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-black/70 dark:text-white/70">
                {post.excerpt}
              </p>
              <div className="mt-3 flex gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/10 px-2.5 py-0.5 text-xs text-black/60 dark:border-white/15 dark:text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
