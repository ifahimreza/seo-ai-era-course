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

### Real-life example and quiz

These two sections are optional. Every lesson in the course includes them, and a future `day-NN.md` can use the same headings. The site styles them whenever it finds them. Put them after the teaching sections and before `## Do today`, so the action and the posts stay at the end.

`## Real-life example` is plain paragraphs, about 150 to 250 words. Frame it as an illustrative example. Do not invent statistics or put fake quotes in a real person's mouth.

`## Quiz` is 4 or 5 questions. Each one is a `### Q1.` heading (then Q2, Q3, and so on) and a native details block:

```markdown
### Q1. Question text?

<details>
<summary>Show answer</summary>

One or two sentences that explain the answer.
</details>
```

The site turns each question into a card. The summary text should stay `Show answer`. No points, streaks, or saved progress. If you leave the details tags off and put the answer in the paragraphs under the heading, the card still works.

`content/landing-copy.md` is the landing page wording. Phrases such as “10 short lessons” stay as written there. The lesson cards themselves come from the day files.

## Deploy

This is a normal Next.js app. On Vercel, import the GitHub repo and leave the framework preset on Next.js. Set `NEXT_PUBLIC_SITE_URL` to the public site URL (for example `https://your-domain.example`). It is used for canonical URLs, Open Graph URLs, and the sitemap. If you leave it unset, those URLs use `http://localhost:3000`.
