const data = require("./content-data");
const pages = data.pages || [];
const posts = data.posts || [];
const site = Object.assign(
  {
    title: "Less Press",
    tagline: "",
    homepage: "page",
    theme: "paper",
    accent: "#8c3b2a",
    type: "editorial",
    width: "comfortable",
  },
  data.site || {}
);

const THEMES = {
  paper: { paper: "#f4efe6", ink: "#1c1915", muted: "#6d645b", line: "#e3d8c8", card: "#fffdf8", accent: "#8c3b2a" },
  ink: { paper: "#161411", ink: "#f4efe6", muted: "#b7aa9a", line: "#3a332c", card: "#221e1a", accent: "#e07a5f" },
  forest: { paper: "#eef3ec", ink: "#14211b", muted: "#5c6b62", line: "#d3e0d6", card: "#f8fbf7", accent: "#1f6b45" },
  night: { paper: "#0f1419", ink: "#e7eef5", muted: "#9aa8b5", line: "#243140", card: "#17202a", accent: "#7eb6ff" },
};

const TYPES = {
  editorial: { display: "Fraunces, Georgia, serif", body: '"Source Serif 4", Georgia, serif', ui: "Outfit, system-ui, sans-serif" },
  sans: { display: "Outfit, system-ui, sans-serif", body: "Outfit, system-ui, sans-serif", ui: "Outfit, system-ui, sans-serif" },
  classic: { display: "Newsreader, Georgia, serif", body: "Newsreader, Georgia, serif", ui: "Outfit, system-ui, sans-serif" },
};

const WIDTHS = { narrow: "640px", comfortable: "740px", wide: "980px" };

function esc(value) {
  return String(value || "").replace(/[&<>"']/g, (ch) => {
    if (ch === "&") return "&" + "amp;";
    if (ch === "<") return "&" + "lt;";
    if (ch === ">") return "&" + "gt;";
    if (ch === '"') return "&" + "quot;";
    return "&" + "#39;";
  });
}

function safeColor(value, fallback) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(value || "")) ? value : fallback;
}

function fmtDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return esc(value);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function requestPath(event) {
  const headerPath = event.headers && (event.headers["x-forwarded-uri"] || event.headers["x-nf-request-path"]);
  const raw = headerPath || event.rawUrl || event.path || "/";
  const withoutHost = String(raw).replace(/^https?:\/\/[^/]+/i, "");
  return withoutHost.split("?")[0].replace(/^\/+/, "") || "home";
}

function layout(title, body, { home = false } = {}) {
  const theme = THEMES[site.theme] || THEMES.paper;
  const accent = safeColor(site.accent, theme.accent);
  const fonts = TYPES[site.type] || TYPES.editorial;
  const width = WIDTHS[site.width] || WIDTHS.comfortable;
  const tagline = site.tagline
    ? `<p class="tagline">${esc(site.tagline)}</p>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)} · ${esc(site.title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Newsreader:opsz,wght@6..72,500;6..72,650&family=Outfit:wght@400;500&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
  <style>
    :root {
      --paper: ${theme.paper};
      --ink: ${theme.ink};
      --muted: ${theme.muted};
      --line: ${theme.line};
      --card: ${theme.card};
      --accent: ${accent};
      --display: ${fonts.display};
      --body: ${fonts.body};
      --ui: ${fonts.ui};
    }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--body); font-size: 1.125rem; line-height: 1.7; }
    .wrap { max-width: ${width}; margin: 0 auto; padding: 2.25rem 1.25rem 4rem; }
    .mast { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; border-bottom: 1.5px solid var(--ink); padding-bottom: .7rem; }
    .brand { font-family: var(--display); font-weight: 640; font-size: 1.45rem; letter-spacing: -.03em; color: inherit; text-decoration: none; }
    nav { font-family: var(--ui); }
    nav a { color: var(--muted); text-decoration: none; margin-left: 1rem; font-size: .78rem; letter-spacing: .08em; text-transform: uppercase; }
    nav a:hover { color: var(--accent); }
    .tagline { margin: .7rem 0 0; color: var(--muted); font-family: var(--ui); font-size: .92rem; }
    header.site { margin-bottom: 2.2rem; }
    .kicker, .section-label, .meta, footer { font-family: var(--ui); }
    .kicker { font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); margin: 0 0 .6rem; }
    .prose h1, .prose h2, .card h2, .card h3 { font-family: var(--display); font-weight: 640; letter-spacing: -.03em; line-height: 1.12; }
    .prose h1 { font-size: clamp(2.2rem, 5vw, 3.3rem); margin: 0 0 1rem; }
    .prose h2 { font-size: 1.7rem; margin: 1.8rem 0 .6rem; }
    .prose p { margin: 0 0 1rem; }
    .prose ul { margin: 0 0 1.2rem; padding-left: 1.2rem; }
    .prose a { color: var(--accent); }
    .prose code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .86em; background: var(--line); padding: .1em .35em; }
    .dek { color: var(--muted); font-size: 1.2rem; margin: -.2rem 0 1.4rem; }
    .section-label { font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); margin: 2.4rem 0 .8rem; }
    .cards { display: grid; gap: .8rem; }
    .card { display: block; background: var(--card); border: 1px solid var(--line); padding: 1.05rem 1.15rem 1.1rem; text-decoration: none; color: inherit; }
    .card:hover { border-color: var(--accent); }
    .card h2, .card h3 { margin: 0 0 .25rem; font-size: 1.35rem; }
    .meta { color: var(--muted); font-size: .82rem; margin: 0 0 .45rem; }
    .card p { margin: 0; }
    footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid var(--line); color: var(--muted); font-size: .78rem; }
    ${home ? ".prose h1 { font-size: clamp(2.6rem, 6vw, 3.8rem); }" : ""}
  </style>
  <script>
    (function () {
      var hash = location.hash || "";
      if (hash.indexOf("_token") !== -1) location.replace("/admin/" + hash);
    })();
  </script>
</head>
<body>
  <div class="wrap">
    <header class="site">
      <div class="mast">
        <a class="brand" href="/">${esc(site.title)}</a>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/blog">Blog</a>
          <a href="/api/posts">API</a>
        </nav>
      </div>
      ${tagline}
    </header>
    ${body}
    <footer>${esc(site.title)} · appearance and content edited in /admin/</footer>
  </div>
</body>
</html>`;
}

function articleCard(post, heading) {
  return `<a class="card" href="/blog/${esc(post.slug)}">
    <${heading}>${esc(post.title)}</${heading}>
    <p class="meta">${esc(fmtDate(post.publishedAt))}${post.author ? " · " + esc(post.author) : ""}</p>
    <p>${esc(post.excerpt)}</p>
  </a>`;
}

function blogList(title) {
  const cards = posts.map((post) => articleCard(post, "h2")).join("");
  return layout(title, `
    <div class="prose"><h1>${esc(title)}</h1></div>
    <div class="cards">${cards || "<p>No posts yet.</p>"}</div>
  `);
}

exports.handler = async (event) => {
  const path = requestPath(event);
  let statusCode = 200;
  let html = "";

  if (path === "home") {
    if (site.homepage === "posts") {
      html = blogList("Latest");
    } else {
      const home = pages.find((page) => page.slug === "home");
      const recent = posts.slice(0, 3).map((post) => articleCard(post, "h3")).join("");
      html = layout("Home", `
        <div class="prose">${home ? home.html : `<h1>${esc(site.title)}</h1>`}</div>
        <p class="section-label">Latest</p>
        <div class="cards">${recent || "<p>No posts yet.</p>"}</div>
      `, { home: true });
    }
  } else if (path === "about") {
    const page = pages.find((item) => item.slug === "about");
    html = page
      ? layout(page.title, `<div class="prose">${page.html}</div>`)
      : layout("About", "<div class=\"prose\"><h1>About</h1></div>");
  } else if (path === "blog") {
    html = blogList("Blog");
  } else if (path.startsWith("blog/")) {
    const slug = decodeURIComponent(path.slice("blog/".length));
    const post = posts.find((item) => item.slug === slug);
    if (!post) {
      statusCode = 404;
      html = layout("Not found", "<div class=\"prose\"><h1>Post not found</h1><p>That story is not here.</p></div>");
    } else {
      html = layout(post.title, `
        <article class="prose">
          <p class="kicker">Essay</p>
          <h1>${esc(post.title)}</h1>
          <p class="meta">${esc(fmtDate(post.publishedAt))}${post.author ? " · " + esc(post.author) : ""}</p>
          ${post.excerpt ? `<p class="dek">${esc(post.excerpt)}</p>` : ""}
          ${post.html.replace(/^<h[12]>[\s\S]*?<\/h[12]>/, "")}
        </article>
      `);
    }
  } else {
    statusCode = 404;
    html = layout("Not found", "<div class=\"prose\"><h1>Page not found</h1><p><a href=\"/\">Back home</a></p></div>");
  }

  return {
    statusCode,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
    body: html,
  };
};
