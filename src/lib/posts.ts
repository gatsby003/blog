export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "hello-world",
    title: "Hello, World",
    date: "2026-07-01",
    excerpt:
      "The first post on this blog: why it exists and what to expect here.",
    tags: ["meta"],
    content: [
      "Every blog starts somewhere, and this one starts here. The goal is simple: a quiet place to write down what I learn while building software.",
      "Expect short notes on TypeScript, React, and the occasional detour into infrastructure. Nothing polished, everything practical.",
    ],
  },
  {
    slug: "server-components-in-practice",
    title: "Server Components in Practice",
    date: "2026-07-12",
    excerpt:
      "What actually changes when you move data fetching into React Server Components.",
    tags: ["react", "next.js"],
    content: [
      "Server Components remove a whole category of glue code. Data fetching happens where the data lives, and the client bundle only receives what it needs to be interactive.",
      "The trade-off is a sharper boundary: anything that needs state or effects must opt in with a client directive, and that boundary is now something you design rather than something you inherit.",
    ],
  },
  {
    slug: "styling-with-tailwind",
    title: "Styling With Tailwind Without the Mess",
    date: "2026-07-24",
    excerpt:
      "A few habits that keep utility-first CSS readable as a project grows.",
    tags: ["css", "tailwind"],
    content: [
      "Utility classes get a bad reputation because long class strings are hard to scan. The fix is not abandoning them, it is extracting components early.",
      "Keep layout utilities on the container, keep visual utilities on the leaf, and let a small set of shared components own the repeated patterns.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
