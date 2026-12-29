const express = require("express");
const serverless = require("serverless-http");
const { pages, posts } = require("../../content");

const app = express();
app.use(express.json());

// API routes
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
