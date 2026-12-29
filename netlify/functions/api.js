const express = require("express");
const serverless = require("serverless-http");

const pages = [
  {
    id: 1,
    title: "Home",
    slug: "home",
    content: `<h1>Welcome to Serverless WordPress</h1>
<p>This is a lightweight, serverless-friendly alternative to WordPress, inspired by useful ideas from Strapi (content types, structured content, API-first).</p>
<ul>
  <li>Content stored as JSON (Git-friendly, no always-on database required)</li>
  <li>REST API for content</li>
  <li>Renders real HTML pages</li>
  <li>Designed to deploy easily to Netlify Functions</li>
</ul>
<p>Cost-effective because it scales to zero and has no heavy boot process.</p>`,
    excerpt: "A cost-effective serverless WordPress alternative.",
    status: "published"
  },
  {
    id: 2,
    title: "About",
    slug: "about",
    content: `<h1>About</h1>
<p>Built by combining practical CMS patterns with a serverless architecture.</p>
<p>Unlike Strapi, this does not require a long-running process or multi-second cold starts.</p>`,
    excerpt: "How this works.",
    status: "published"
  }
];

const posts = [
  {
    id: 1,
    title: "Why Serverless CMS?",
    slug: "why-serverless-cms",
    content: `<h2>Why Serverless CMS?</h2>
<p>Traditional WordPress and even Strapi expect an always-on server. That costs money even when no one is visiting.</p>
<p>A serverless approach means you pay only for actual usage.</p>`,
    excerpt: "Cost and architecture advantages of a serverless content system.",
    author: "Serverless Team",
    publishedAt: "2026-12-28",
    status: "published"
  },
  {
    id: 2,
    title: "Getting Started",
    slug: "getting-started",
    content: `<h2>Getting Started</h2>
<p>Connect this repo to Netlify and it should just work.</p>
<p>Content is currently inlined so the functions are self-contained.</p>`,
    excerpt: "How to run and extend this project.",
    author: "Serverless Team",
    publishedAt: "2026-12-28",
    status: "published"
  }
];

const app = express();
app.use(express.json());

app.get("/api/pages", (req, res) => {
  res.json(pages.filter((p) => p.status === "published"));
});

app.get("/api/pages/:slug", (req, res) => {
  const page = pages.find((p) => p.slug === req.params.slug && p.status === "published");
  if (!page) return res.status(404).json({ error: "Page not found" });
  res.json(page);
});

app.get("/api/posts", (req, res) => {
  res.json(posts.filter((p) => p.status === "published"));
});

app.get("/api/posts/:slug", (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug && p.status === "published");
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

module.exports.handler = serverless(app);
