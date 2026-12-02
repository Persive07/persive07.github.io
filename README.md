# Cherish Billa: personal website

My personal website: https://persive07.github.io

Built from the [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) (MIT), changed into a one-page static site for GitHub Pages.

## Editing the content

All the text on the site lives in **`src/data/resume.tsx`**: about, interests, experience, academics, projects, hobbies and links. Edit that file, commit, and push. The site rebuilds and goes live in about two minutes.

Images live in `public/`:

| File | Used for |
| --- | --- |
| `me.jpeg` | Profile photo (square, 900 px) |
| `iitg.png`, `google.svg`, `hanyang.png` | Logos in Experience and Academics |
| `btp-poster.jpg` | Poster image on the thesis project card |
| `code-for-good.jpg` | Photo on the Code for Good project card |
| `btp-poster.pdf` | Full poster that opens when you click the preview |
| `og.jpg` | Image shown when the link is shared (LinkedIn, WhatsApp, etc.). Made by `scripts/make-og-image.py` (see the notes at the top of that file). |
| `robots.txt`, `sitemap.xml` | Help search engines find the site |
| `resume.pdf` | Resume linked from the icon in the bottom menu (phone number removed). To update it, replace this file with your new PDF. |
| `photos/*.jpg` | "My Recent Travels" photos. Add or move one by editing `photos` in `src/data/resume.tsx` (each entry says which column it goes in and its shape). |

To change a logo, put an image in `public/` and set `logoUrl: "/your-file.png"` on that entry.

## Publishing

`.github/workflows/deploy.yml` builds the site with `pnpm build` (a static export into `out/`) and publishes it to GitHub Pages on every push to `main`.

One-time setup: in the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Running it locally (optional)

```bash
pnpm install
pnpm dev      # http://localhost:3000
```
