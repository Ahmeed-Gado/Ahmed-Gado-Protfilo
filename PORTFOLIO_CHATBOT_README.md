# Portfolio assistant

A small chat panel (`src/components/chat/ChatAssistant.tsx`) backed by `src/app/api/chat/route.ts`, which calls OpenAI from the server.

## Updating what it knows

Edit the files in `src/content`. The page and the assistant's prompt are both built from them, so there is nothing to update twice.

## Settings

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Required. Without it, or without account credit, the panel shows the email address instead. |
| `OPENAI_MODEL` | Optional. Defaults to `gpt-4o-mini`. |

The site needs a host that runs Next.js server routes, such as Vercel. A static export (Firebase Hosting serving `out`) cannot run the assistant.

## Hero frames

`public/hero` holds the scroll-driven frames, rendered by `scripts/render-hero/render.mjs`. To use real video footage, export it as numbered WebP frames with the same names and update the counts in `src/lib/frames.ts`.
