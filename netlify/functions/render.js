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

function layout(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} · Serverless WordPress</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; color: #222; }
    nav { margin-bottom: 2rem; }
    nav a { margin-right: 1rem; color: #0066cc; text-decoration: none; }
    nav a:hover { text-decoration: underline; }
    article { margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #eee; }
    .meta { color: #666; font-size: 0.9rem; }
    footer { margin-top: 3rem; color: #888; font-size: 0.85rem; }
  </style>
</head>
<body>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/blog">Blog</a>
    <a href="/api/posts">API</a>
  </nav>
  ${body}
  <footer>
    Serverless WordPress alternative · Inspired by Strapi content-type patterns · Deployed on Netlify Functions
  </footer>
</body>
</html>`;
}

exports.handler = async (event) => {
  // Prefer rawUrl or path; Netlify provides both
  const rawPath = (event.rawUrl || event.path || "/").replace(/^https?:\/\/[^/]+/, "");
  const path = rawPath.replace(/^\//, "").split("?")[0] || "home";

  let statusCode = 200;
  let body = "";

  if (path === "home" || path === "" || path === "/") {
    const home = pages.find((p) => p.slug === "home");
    const recent = posts.slice(0, 3);
    body = `
      ${home.content}
      <h2>Recent Posts</h2>
      ${recent
        .map(
          (p) => `
        <article>
          <h3><a href="/blog/${p.slug}">${p.title}</a></h3>
          <p class="meta">${p.publishedAt} · ${p.author}</p>
          <p>${p.excerpt}</p>
        </article>`
        )
        .join("")}
    `;
    body = layout("Home", body);
  } else if (path === "about") {
    const page = pages.find((p) => p.slug === "about");
    body = layout(page.title, page.content);
  } else if (path === "blog") {
    body = `
      <h1>Blog</h1>
      ${posts
        .map(
          (p) => `
        <article>
          <h2><a href="/blog/${p.slug}">${p.title}</a></h2>
          <p class="meta">${p.publishedAt} · ${p.author}</p>
          <p>${p.excerpt}</p>
        </article>`
        )
        .join("")}
    `;
    body = layout("Blog", body);
  } else if (path.startsWith("blog/")) {
    const slug = path.replace("blog/", "");
    const post = posts.find((p) => p.slug === slug);
    if (!post) {
      statusCode = 404;
      body = layout("Not Found", "<h1>Post not found</h1>");
    } else {
      body = `
        <article>
          <h1>${post.title}</h1>
          <p class="meta">${post.publishedAt} · ${post.author}</p>
          ${post.content}
        </article>
      `;
      body = layout(post.title, body);
    }
  } else {
    statusCode = 404;
    body = layout("Not Found", `<h1>Page not found</h1><p>Path: ${path}</p>`);
  }

  return {
    statusCode,
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body,
  };
};
