import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function inline(raw) {
  let s = String(raw)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const ok = /^(https?:|mailto:|\/|#)/.test(href);
    return ok ? `<a href="${href}">${label}</a>` : label;
  });
  return s;
}

function mdToHtml(md) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  let html = "";
  let inList = false;
  const flush = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };
  for (const line of lines) {
    if (!line.trim()) {
      flush();
      continue;
    }
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      flush();
      const level = h[1].length;
      html += `<h${level}>${inline(h[2])}</h${level}>`;
      continue;
    }
    const li = line.match(/^[-*]\s+(.*)$/);
    if (li) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${inline(li[1])}</li>`;
      continue;
    }
    flush();
    html += `<p>${inline(line)}</p>`;
  }
  flush();
  return html;
}

function parseFile(text, fallbackSlug) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const meta = {};
  let body = text;
  if (match) {
    body = match[2];
    for (const line of match[1].split(/\r?\n/)) {
      const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
      if (!kv) continue;
      let value = kv[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      meta[kv[1]] = value;
    }
  }
  return {
    title: meta.title || fallbackSlug,
    slug: meta.slug || fallbackSlug,
    excerpt: meta.excerpt || "",
    author: meta.author || "",
    publishedAt: meta.publishedAt || "",
    status: meta.status || "published",
    html: mdToHtml(body.trim()),
  };
}

function loadDir(dir) {
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const slug = name.replace(/\.md$/, "");
      return parseFile(readFileSync(join(dir, name), "utf8"), slug);
    })
    .filter((item) => item.status !== "draft");
}

const pages = loadDir("content/pages");
const posts = loadDir("content/posts").sort((a, b) =>
  String(b.publishedAt).localeCompare(String(a.publishedAt))
);

mkdirSync("netlify/functions", { recursive: true });
writeFileSync(
  "netlify/functions/content-data.js",
  "module.exports = " + JSON.stringify({ pages, posts }, null, 2) + ";\n"
);
console.log(`Built ${pages.length} pages and ${posts.length} posts`);
