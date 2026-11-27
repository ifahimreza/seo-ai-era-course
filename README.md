# SEO in the AI Era

A free beginner course site. One landing page, plus one page for each lesson in `content/`. No accounts, forms, or database. Pages are prerendered at build time.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To share a public link, install [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/), leave the dev server running, and in a second terminal:

```bash
npm run tunnel
```

That runs `cloudflared tunnel --url http://localhost:3000` (a quick tunnel, no Cloudflare account). The command prints a `https://….trycloudflare.com` URL. It lasts only while that process is running.

## Add a lesson

Drop a new file in `content/` named `day-NN.md`, for example `day-11.md`, then commit and push. The site reads every `day-NN.md` in that folder, so the landing grid, day dots, previous and next links, the “Day N of X” label, and the sitemap follow whatever files are there. No code change.

Each lesson file needs:

1. A first heading: `# Day N: Title`
2. A one-line summary on the next line: `> summary`

To replace a lesson, edit that file and push. Keep the filename pattern. Check with `npm run build` before you push if you want to catch a missing heading or summary.

`content/landing-copy.md` is the landing page wording. Phrases such as “10 short lessons” stay as written there. The lesson cards themselves come from the day files.

## Deploy

This is a normal Next.js app. On Vercel, import the GitHub repo and leave the framework preset on Next.js. Set `NEXT_PUBLIC_SITE_URL` to the public site URL (for example `https://your-domain.example`). It is used for canonical URLs, Open Graph URLs, and the sitemap. If you leave it unset, those URLs use `http://localhost:3000`.
