const express = require("express");
const serverless = require("serverless-http");
const { pages, posts } = require("./content-data");

const app = express();

function published(list) {
  return list.filter((item) => item.status === "published");
}

app.get(["/api/pages", "/.netlify/functions/api/pages"], (req, res) => {
  res.json(published(pages));
});

app.get(["/api/pages/:slug", "/.netlify/functions/api/pages/:slug"], (req, res) => {
  const page = published(pages).find((item) => item.slug === req.params.slug);
  if (!page) return res.status(404).json({ error: "Page not found" });
  res.json(page);
});

app.get(["/api/posts", "/.netlify/functions/api/posts"], (req, res) => {
  res.json(published(posts));
});

app.get(["/api/posts/:slug", "/.netlify/functions/api/posts/:slug"], (req, res) => {
  const post = published(posts).find((item) => item.slug === req.params.slug);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

module.exports.handler = serverless(app);
