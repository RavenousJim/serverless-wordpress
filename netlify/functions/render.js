const { pages, posts } = require("../../content");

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
  const path = event.path.replace(/^\//, "") || "home";
  let statusCode = 200;
  let body = "";

  if (path === "home" || path === "") {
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
    body = layout("Not Found", "<h1>Page not found</h1>");
  }

  return {
    statusCode,
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body,
  };
};
