/**
 * Content types and sample data — inspired by Strapi's content-type model
 * but stored as plain JSON for serverless/Git-friendly deployment.
 */

const contentTypes = {
  page: {
    name: "Page",
    fields: ["title", "slug", "content", "excerpt", "status"]
  },
  post: {
    name: "Post",
    fields: ["title", "slug", "content", "excerpt", "author", "publishedAt", "status"]
  }
};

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
  <li>Designed to deploy easily to Netlify Functions, Vercel, or any Node host</li>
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
<p>Unlike Strapi, this does not require a long-running process or multi-second cold starts. Content is file-based and the renderer is a thin Express app (or can be adapted to pure serverless functions).</p>`,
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
<p>A serverless approach means you pay only for actual usage. This demo stores content in JSON files and renders pages on demand.</p>
<p>Useful Strapi ideas we kept:</p>
<ul>
  <li>Content types with defined fields</li>
  <li>REST API</li>
  <li>Structured, reusable content</li>
</ul>
<p>What we dropped: heavy boot process, mandatory database server, local filesystem assumptions.</p>`,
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
<p>Clone the repo, run <code>npm install && npm start</code>, and visit the site.</p>
<p>To add content, edit <code>content.js</code> or extend the API to accept writes (with authentication).</p>
<p>For production on Netlify: move the data layer to Netlify Blobs or a serverless DB (Neon, Turso, etc.) and expose routes as functions.</p>`,
    excerpt: "How to run and extend this project.",
    author: "Serverless Team",
    publishedAt: "2026-12-28",
    status: "published"
  }
];

module.exports = { contentTypes, pages, posts };
