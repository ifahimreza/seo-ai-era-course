# Day 4: Technical SEO basics

> If Google cannot find, read and store your page, nothing else matters. Fix this layer first.

## Why technical SEO comes first

Remember the chain from Day 1: crawl, index, serve. Technical SEO makes sure the first two steps work.

You do not need to be a developer. You need to check a few things.

## The seven checks

1. **Is the page indexed?** Search `site:yourdomain.com` in Google for a rough look. In Search Console, use the **URL Inspection** bar to check one page. You can also ask Google to recrawl it there.
2. **Is robots.txt blocking anything?** It is a small file at `yourdomain.com/robots.txt` that tells bots where they may go. A wrong line can hide your whole site. Check it.
3. **Do you have a sitemap?** A sitemap is a list of your pages for bots. Google says submitting one in Search Console might speed up discovery. Pages can be found without it.
4. **Does it work on a phone?** Most people search on mobile.
5. **Is it fast enough?** A slow page loses readers. Test with free tools in your browser.
6. **Does it use https?** The padlock. It is now normal.
7. **Are there broken links or long redirect chains?** A redirect is a page sending you to another. Many in a row is messy.

## Real tips from the gurus

- Hridoy: a [technical SEO tip](https://x.com/hridoyreh/status/2124359970091364633): crawl your site, find URLs with multiple redirects, update internal links to the final URL, recrawl to check.
- Hridoy: a [custom 404 page](https://x.com/hridoyreh/status/2125446630128435668) with links to popular pages. It had 113 likes and 170 bookmarks.
- Gagan (@gaganghotra_) noticed a change around the November 2026 core update. Google [chose to index many pages from a site that were earlier "Crawled - currently not indexed"](https://x.com/gaganghotra_/status/2125735564653769001). That status means Google saw the page but chose not to store it. It is common and worth watching.
- seo_bint_ejamil says real SEO work includes [auditing technical architecture, crawl budget and indexing](https://x.com/seo_bint_ejamil/status/2125824621916140011), not only keywords and content. Crawl budget means how many pages Google will crawl on your site in a visit.

## For AI tools too

Chatbots with web search also send bots to your site. Some guides tell you to allow them in robots.txt. Nick's [checklist post](https://x.com/Nick_zv_/status/2103480865229828337) names three: OAI-SearchBot, PerplexityBot and Claude-SearchBot. We cover this on Day 7. For now, open your robots.txt and see if anything blocks bots.

## Learn more

- [Google Search Console: how to use it](https://developers.google.com/search/docs/monitor-debug/search-console-start)
- [Google's learning paths for Search fundamentals and Technical SEO](https://developers.google.com/search/blog/2026/10/seo-learning-paths)

## Real-life example

This is an illustrative example, not a report from a real site.

Noor photographs weddings and keeps the galleries on her own site. A friend said a new gallery was "not on Google." Noor did not buy a tool. She walked the checks from this lesson.

She searched `site:` plus her domain. The home page showed. The new gallery did not. In Search Console she pasted the gallery URL into URL Inspection. It was not indexed. Then she opened `robots.txt` and found a leftover line from a redesign: `Disallow: /galleries/`. Bots could visit the home page and were told to stay out of the galleries.

That one line is the chain from Day 1. If a page is not crawled, it is not indexed, and it cannot be shown. She deleted the Disallow line. She checked that the site used https, and she opened the gallery on her phone. The photos loaded, but a footer link went to an old address that redirected twice. She pointed the footer at the final URL.

She asked Search Console to recrawl the gallery. This example stops there. Indexing is not instant, and the story does not invent a day when the page appeared. What changed is that Google was no longer blocked, and Noor had a short list of what she had fixed.

## Quiz

### Q1. Why does technical SEO come before more writing?

<details>
<summary>Show answer</summary>

Search engines have to crawl and index a page before they can show it. If those two steps fail, a better article still cannot appear.
</details>

### Q2. What does robots.txt do?

<details>
<summary>Show answer</summary>

It is a small file that tells bots where they may go. One wrong Disallow line can hide a whole section of the site, or the whole site.
</details>

### Q3. What does "Crawled - currently not indexed" mean?

<details>
<summary>Show answer</summary>

Google saw the page and chose not to store it, which is common. Improve the page, link to it, and check again later.
</details>

### Q4. Can Google find pages without a sitemap?

<details>
<summary>Show answer</summary>

Yes. A sitemap might speed up discovery, but pages can still be found without one.
</details>

### Q5. Name two of the seven checks.

<details>
<summary>Show answer</summary>

Any two count: indexed or not, robots.txt, a sitemap, works on a phone, fast enough, uses https, and no broken links or long redirect chains.
</details>


## Do today

1. Open `yourdomain.com/robots.txt` for a site you care about. Read it. Is anything blocked that should not be?
2. Use URL Inspection in Search Console on 3 important pages. Write down: indexed or not.

## 3 posts you can use today

```
before you write more content, check if google can even see the content you already have.

robots.txt. sitemap. url inspection.

ten minutes. no tools to buy.
```

```
"crawled, currently not indexed" doesn't mean your page is bad.

it means google looked and said not yet.

improve it, link to it, and check again in a few weeks.
```

```
tip i picked up from an seo account: make a custom 404 page.

add links to your best pages. a dead end becomes a second chance.
```
