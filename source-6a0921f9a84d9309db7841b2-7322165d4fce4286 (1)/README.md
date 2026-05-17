# Maslov Oral Health Initiative

A website for the Maslov Oral Health Initiative — a student-led oral health education outreach project founded by Igor Maslov. The initiative focuses on helping children in Ukraine build healthier oral hygiene habits through short, child-friendly workshops and basic hygiene kit distribution.

## About the project

The site is a single-page informational website with anchor-navigated sections:

- **Home** — Hero section with mission statement
- **About** — Background on the initiative and its founder
- **What We Do** — Workshops, hygiene kit distribution, and caregiver education
- **Ukraine Outreach 2026** — The planned 2026 field programme
- **Get Involved** — Ways to volunteer, donate, partner, or spread the word
- **Contact** — Contact form powered by Netlify Forms

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Forms | Netlify Forms |
| Deployment | Netlify |

## Running locally

```bash
npm install
npm run dev
```

The dev server starts on [http://localhost:3000](http://localhost:3000).

> **Note:** Netlify Forms submissions will not work in local development. They require a Netlify deployment to process. Use a deploy preview to test form submissions.

## Building for production

```bash
npm run build
```

Output is in `dist/client`. Netlify handles deployment automatically from the repository.
