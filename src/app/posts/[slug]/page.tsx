import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { formatDate, getPost, posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl grow px-6 py-16">
      <Link
        href="/"
        className="text-sm text-black/60 hover:underline dark:text-white/60"
      >
        ← All posts
      </Link>

      <article className="mt-8">
        <time
          dateTime={post.date}
          className="text-sm text-black/50 dark:text-white/50"
        >
          {formatDate(post.date)}
        </time>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {post.title}
        </h1>
        <div className="mt-8 flex flex-col gap-5 leading-7 text-black/80 dark:text-white/80">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
