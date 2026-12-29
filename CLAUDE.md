# Ahmed Gado portfolio

Single-page portfolio with an AI chat assistant. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP and Lenis. Live at https://ahmed-gado-protfilo.vercel.app ("protfilo" is the real spelling in the URL and the repo name; do not correct it).

**This GitHub repo is public.** Never commit secrets, job descriptions, tailored CVs or private notes.

## Commands

```bash
npm run dev        # http://localhost:3000
npm test           # node --test, reads the .ts files directly
npm run typecheck
npm run lint
npm run build
```

Run test, typecheck and lint after every change, and build before a push.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/profile.ts` | Name, title, location, availability, contacts, bio, languages, CV path |
| `src/content/career.ts` | `roles` (experience), `education`, `certificates` |
| `src/content/projects.ts` | `featuredProjects`, `moreProjects` |
| `src/content/skills.ts` | `skillGroups` |
| `src/components/sections/`, `src/components/work/` | Page sections that render that content |
| `src/lib/chat.ts`, `src/app/api/chat/route.ts` | Assistant prompt, validation, rate limit, OpenAI call |
| `public/ahmed-gado-cv.pdf` | The CV visitors download |

The page and the assistant's prompt are both built from `src/content`, so facts are edited there once. These places repeat facts as plain text and need a manual check when experience, title or location changes:

- `src/components/sections/Intro.tsx`: the "Most recently I built..." sentence
- `src/components/sections/About.tsx`: the handwritten caption by the portrait
- `src/app/layout.tsx`: meta description and the JSON-LD address
- `src/content/profile.ts`: `bio`, `title`, `availability`
- `tests/chat.test.mjs`: facts the prompt must contain
- `public/ahmed-gado-cv.pdf`

## Adding experience

1. Add a `Role` to `roles` in `career.ts`. The page shows them in array order. Current order: internships, then the two ongoing founder roles.
2. `current: true` fills the timeline dot. Use the period format `Mar 2026 – Sep 2026` (en dash), or `2025 – Present`.
3. `company` is the React key in the timeline, so a second role at the same company needs the key in `Experience.tsx` changed first.
4. Links must be `https` (tested). Leave `href` out if there is no site.
5. Add new skills to `skills.ts`. For a logo, map the exact skill name in `src/components/ui/SkillIcon.tsx`; without a mapping it shows as text.
6. A project needs a unique `slug` and either an `image` in `public/work` (16:9 WebP) or a `figure`. Use `artworkNote` when the artwork is not a real product screen.
7. Go through the manual-check list above.

## CV

The CV is a one-page A4 PDF: navy header band, then About, Technical Skills, Work Experience, Projects, Education, Certifications & Languages. Its source is `cv/build.py` (ReportLab, run `python cv/build.py`), which exists only on Ahmed's machine because `/cv/` is git-ignored. It builds `cv/general.pdf` and the tailored versions, and fails if one runs past a page.

**Replacing the public CV:** copy `cv/general.pdf` over it. Keep the path `public/ahmed-gado-cv.pdf` so every download link keeps working, then make `src/content` agree with it.

**Tailoring to a job description:**

1. Take facts only from `src/content`, the current CV and what Ahmed says. Never invent or inflate employers, dates, titles, numbers or skills. Internships stay labelled as internships.
2. List the job's requirements and mark each as met, partly met or missing. Show Ahmed the gaps, and ask whether he has experience that covers them, before writing.
3. Reorder and reword real experience to lead with what the job asks for, using its exact terms where they are true.
4. Keep it to one page, with selectable text and standard headings so applicant tracking systems can read it. Check the text extraction and look at the rendered page before handing it over.
5. Save it as `cv/<company>-<role>.pdf` with its editable source beside it. Add new versions as a function in `cv/build.py`.
6. A tailored CV never replaces the public one unless Ahmed asks.

## Writing style

Plain first-person English, specific and factual, with no hype. Describe Ahmed as a junior software developer; "vibe coding" branding was removed on purpose.

## Design conventions

- Colours and fonts are tokens in `src/app/globals.css`: white, ink and one red accent. Reuse the `display`, `serif`, `hand`, `wrap` and `btn` classes.
- Animate through the data attributes handled in `MotionRoot.tsx` (`data-lines`, `data-stagger`, `data-parallax`, `data-draw`) so sections can stay server components. Respect `prefers-reduced-motion`.

## Gotchas

- Do not set `output: "export"` in `next.config.ts`: it removes `/api/chat`. `firebase.json` and `out/` are left over from the old static hosting.
- Files imported by the tests, and their own imports, use relative paths with a `.ts` extension, because Node runs them without the `@/` alias.
- The assistant needs `OPENAI_API_KEY` (`.env.local` locally, project settings on Vercel). `OPENAI_MODEL` is optional.
- `src/dataconnect-generated` is generated code. Do not edit it.
- `scripts/optimise-images.mjs` and `scripts/render-hero` rebuild committed artwork, and are not part of the build.
