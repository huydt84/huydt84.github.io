/** Facts that read the same in every language. */

const github = "https://github.com/huydt84";
const runtimeBlog = `${github}/mlx-server-runtime/blob/main/docs/blog`;
const llamaPull = (number: number) => `https://github.com/ggml-org/llama.cpp/pull/${number}`;

export const contact = {
  email: "viethuy061002@gmail.com",
  github,
  linkedin: "https://www.linkedin.com/in/huydt84",
};

export const mlxAir = {
  repo: `${github}/mlx-server-runtime`,
  posts: `${github}/mlx-server-runtime/tree/main/docs/blog`,
  install:
    "curl -fsSL https://github.com/huydt84/mlx-server-runtime/releases/latest/download/install.sh | sh",
};

export interface Benchmark {
  model: string;
  metric: "timePerToken" | "timeToFirstToken";
  before: string;
  after: string;
  url: string;
}

/** Copied from the MLX Air engineering posts, which cite the checked-in results. */
export const benchmarks: Benchmark[] = [
  {
    model: "LFM2.5-8B-A1B, 4-bit",
    metric: "timePerToken",
    before: "18.95 ms",
    after: "5.80 ms",
    url: `${runtimeBlog}/2026-11-22-decode-performance-retrospective.md`,
  },
  {
    model: "Qwen3-4B, 4-bit",
    metric: "timePerToken",
    before: "14.52 ms",
    after: "11.04 ms",
    url: `${runtimeBlog}/2026-11-22-decode-performance-retrospective.md`,
  },
  {
    model: "Loyal-6GB, 27B ternary",
    metric: "timePerToken",
    before: "131.04 ms",
    after: "39.08 ms",
    url: `${runtimeBlog}/2026-12-24-loyal-6gb-gguf-ternary-roofline.md`,
  },
  {
    model: "Inkling-2-Mini",
    metric: "timeToFirstToken",
    before: "17.8 s",
    after: "9.7 s",
    url: `${runtimeBlog}/2026-11-26-packed-prefill-simdgroup-matrices.md`,
  },
];

/** Newest first. */
export const engineeringPosts = [
  { title: "How to profile any MLX model on Apple Silicon", file: "2026-12-25-how-to-profile-llm-stt-tts-on-apple-silicon.md", date: "2026-12-25" },
  { title: "Decode performance retrospective: from 18.9 ms to 5.8 ms per token", file: "2026-11-22-decode-performance-retrospective.md", date: "2026-11-22" },
  { title: "Writing a paged decode attention kernel in Metal", file: "2026-11-22-paged-decode-attention-metal.md", date: "2026-11-22" },
  { title: "Prefix caching: radix trees vs. block hashes", file: "2026-11-22-prefix-caching-radix-vs-block-hash.md", date: "2026-11-22" },
].map(({ title, file, date }) => ({ title, date: new Date(date), url: `${runtimeBlog}/${file}` }));

/** Merged upstream, newest first. Descriptions live in i18n.ts under the same keys. */
export const pullRequests = [
  {
    project: "llama.cpp",
    items: [
      { key: "neobert", url: llamaPull(14164) },
      { key: "geglu", url: llamaPull(14074) },
      { key: "distilbert", url: llamaPull(13907) },
      { key: "bertRerank", url: llamaPull(13858) },
    ],
    all: "https://github.com/ggml-org/llama.cpp/pulls?q=is%3Apr+is%3Amerged+author%3Ahuydt84",
  },
  {
    project: "testcontainers-python",
    items: [
      { key: "replicaSet", url: "https://github.com/testcontainers/testcontainers-python/pull/1092" },
    ],
  },
] as const;

export type PullRequestKey = (typeof pullRequests)[number]["items"][number]["key"];
