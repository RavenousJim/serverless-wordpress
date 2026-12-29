# Serverless WordPress (Netlify)

Lightweight, serverless WordPress alternative designed for Netlify.

## Concepts borrowed from Strapi
- Content types with defined fields
- REST API for content (`/api/pages`, `/api/posts`)
- Structured, reusable content

## What makes it serverless / Netlify-native
- Content stored in plain JS/JSON (no always-on database)
- HTML pages rendered by Netlify Functions
- API served by Netlify Functions
- Scales to zero — you pay only when requests come in
- No multi-second boot process

## Local development
```bash
npm install
npx netlify dev
```

## Deploy
Connect this folder to a Netlify site (or push to GitHub and link the repo).  
Netlify will use the `netlify.toml` to serve both the API and the HTML pages via functions.

## Routes
- `/` — Home page
- `/about` — About page
- `/blog` — Blog listing
- `/blog/:slug` — Individual post
- `/api/posts` and `/api/pages` — JSON API
