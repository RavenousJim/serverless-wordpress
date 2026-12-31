module.exports = {
  "site": {
    "title": "Less Press",
    "tagline": "A serverless WordPress alternative",
    "homepage": "page",
    "template": "lesspress",
    "theme": "paper",
    "accent": "#8c3b2a",
    "type": "editorial",
    "width": "comfortable"
  },
  "pages": [
    {
      "title": "About",
      "slug": "about",
      "excerpt": "How this works.",
      "author": "",
      "publishedAt": "",
      "status": "published",
      "html": "<h1>About</h1><p>Built by combining practical CMS patterns with a serverless architecture.</p><p>Unlike traditional WordPress or Strapi, this does not require a long-running process or multi-second cold starts. Content is file-based and managed through Decap CMS.</p>"
    },
    {
      "title": "Home",
      "slug": "home",
      "excerpt": "A cost-effective serverless WordPress alternative.",
      "author": "",
      "publishedAt": "",
      "status": "published",
      "html": "<h1>Welcome to Serverless WordPress</h1><p>This is a lightweight, serverless-friendly alternative to WordPress, inspired by useful ideas from Strapi (content types, structured content, API-first).</p><ul><li>Content stored as Markdown (Git-friendly, no always-on database required)</li><li>REST API for content</li><li>Renders real HTML pages</li><li>Designed to deploy easily to Netlify Functions</li><li>Editable via Decap CMS at <code>/admin/</code></li></ul><p>Cost-effective because it scales to zero and has no heavy boot process.</p>"
    }
  ],
  "posts": [
    {
      "title": "Getting Started",
      "slug": "getting-started",
      "excerpt": "How to run and extend this project.",
      "author": "Serverless Team",
      "publishedAt": "2026-12-28T00:00:00.000Z",
      "status": "published",
      "html": "<h2>Getting Started</h2><p>Connect this repo to Netlify, enable Identity + Git Gateway, then visit <code>/admin/</code> to edit content.</p><p>Changes made in the CMS commit back to the repo and trigger a rebuild.</p>"
    },
    {
      "title": "Why Serverless CMS?",
      "slug": "why-serverless-cms",
      "excerpt": "Cost and architecture advantages of a serverless content system.",
      "author": "Serverless Team",
      "publishedAt": "2026-12-28T00:00:00.000Z",
      "status": "published",
      "html": "<h2>Why Serverless CMS?</h2><p>Traditional WordPress and even Strapi expect an always-on server. That costs money even when no one is visiting.</p><p>A serverless approach means you pay only for actual usage. Content lives in Markdown files and is edited through Decap CMS.</p>"
    }
  ]
};
