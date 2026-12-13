# Vedant Sahu: portfolio

An "engineering notebook" portfolio: cream paper in light mode, a chalkboard in dark mode, hand-drawn annotations and sticky-note projects. Built with Next.js.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

All text, links, projects and skills are in **`data/portfolio.ts`**. Wrap words in `**double asterisks**` to give them a highlighter mark.

| What | Where |
| --- | --- |
| Photo | Put `photo.jpg` (or `.png` / `.webp`) in `public/`. It shows up as the polaroid. |
| Resume | Replace `public/Vedant_Sahu_Resume.pdf` (keep the same name). |
| Hero tagline | `profile.tagline` in `data/portfolio.ts` |
| Project pictures | Put images in `public/projects/` and list them in the project's `shots`. A project with no `shots` can use a hand-drawn `sketch` (see `components/Sketch.tsx`). |
| Colours | CSS variables at the top of `app/globals.css` |

## Contact form

1. Get a free access key at https://web3forms.com.
2. Copy `.env.local.example` to `.env.local` and paste the key.
3. On Vercel, add `NEXT_PUBLIC_WEB3FORMS_KEY` under Project → Settings → Environment Variables.

Until a key is set, the form tells visitors to email you instead.

## Deploy

Push to GitHub, import the repo on https://vercel.com, and deploy. No other configuration is needed.
