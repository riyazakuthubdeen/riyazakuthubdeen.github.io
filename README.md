# Riyaza Kuthubdeen — Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run it

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Deploy `dist/` to Vercel, Netlify, GitHub Pages or any static host (asset paths are relative, so sub-paths work too).

## Editing content

All text lives in **`src/content.ts`**. Nothing in the components needs to change to update the site.

Items still waiting for details (they currently show a neutral "coming soon" note):

| What | Where in `content.ts` |
|---|---|
| Daraz role: 2–4 bullet points | `experience[0].points`, then remove `pending: true` |
| Conference research: title, problem, findings | `projects` → `research` |
| PickMe projects: problem, findings, outcome | `projects` → `multilingual`, `pickup-points`, `feature-validation` |
| CV download button | put the PDF in `public/cv/` and set `profile.cvUrl` |
| Contact form delivery | set `profile.formEndpoint` to a Formspree/Web3Forms URL (otherwise the form opens the visitor's email app) |

Case-study fields (`problem`, `objective`, `findings`, `outcome`) only appear when filled in.

## Visuals

The site uses no photos. The hero's animated "From data to decision" visual is drawn on a canvas in `src/components/InsightEngine.tsx`; its input labels and stage names come from `content.ts`. The colour system (`palette` in `content.ts`) gives each stage, role, skill group and project its own colour.

## After deploying

Change the `og:image` meta tag in `index.html` to the absolute URL of `img/og.jpg` so link previews show the image.

## Accessibility & motion

- Semantic landmarks, skip link, keyboard-operable tabs, dialog with Escape and focus return.
- `prefers-reduced-motion` turns off the intro loader, smooth scrolling, the custom cursor, tilt, colour drift and the hero animation (it shows a still frame instead).
