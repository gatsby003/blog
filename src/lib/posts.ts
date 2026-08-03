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
  {
    slug: "coding-with-ai-agents",
    title: "Coding With AI Agents",
    date: "2026-07-30",
    excerpt:
      "What changes about day-to-day engineering when an agent writes the first draft of the code.",
    tags: ["ai", "agents", "workflow"],
    content: [
      "The interesting shift is not autocomplete getting better. It is that an agent can hold a whole task — read the repo, run the build, read the failure, and try again — which moves the unit of delegation from a line of code to a piece of work.",
      "That makes review the bottleneck rather than typing. The habits that pay off are the ones that make work reviewable: small diffs, a clear description of intent, and tests or a recorded run that show the change actually behaves as claimed.",
      "It also rewards a legible codebase. Explicit types, obvious file layout, and a documented way to run the app and its tests are exactly the context an agent needs, and they happen to be what a new human teammate needs too.",
      "The honest limitation is judgement. An agent will confidently pick an approach when the real answer is to ask whether the feature should exist. Deciding what to build, and what good looks like, is still the part you keep.",
    ],
  },
  {
    slug: "what-movies-teach-about-pacing",
    title: "What Movies Teach About Pacing",
    date: "2026-07-31",
    excerpt:
      "Editing, setup and payoff, and why the best films cut more than they add.",
    tags: ["movies", "craft"],
    content: [
      "A film has roughly two hours to make you care, and almost every decision that matters is a decision about what to leave out. The cut is where the story is actually written.",
      "Setup and payoff do the quiet work. A detail planted in the first ten minutes costs nothing to watch and pays for a scene an hour later that would otherwise need a paragraph of explanation.",
      "The same instinct is why re-watching is worthwhile. Once you know where a film is going, the structure becomes visible: which scene exists only to move a character one step, and which scene earns its place twice.",
      "It transfers to anything you build. Ruthless trimming, planted context, and a clear sense of the ending are as useful in a codebase or a piece of writing as they are in a cutting room.",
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
