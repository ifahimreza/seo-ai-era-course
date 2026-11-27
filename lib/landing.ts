// Wording matches content/landing-copy.md. Lesson cards are not listed
// here: they are read from content/day-NN.md so the grid can grow.

export const landing = {
  courseName: "SEO in the AI Era",
  header: {
    start: "Start Day 1",
    gurus: "Gurus",
  },
  hero: {
    headline: "Learn SEO for the AI era in 10 short lessons.",
    subhead:
      "Google, AI Overviews, ChatGPT and Perplexity all read your pages. This course shows you how to be the page they pick. Short. Plain. For beginners.",
    primary: "Start Day 1",
    secondary: "See all 10 lessons",
    note: "Free. No signup. About 15 to 20 minutes a day.",
  },
  learn: {
    heading: "What you'll learn",
    items: [
      "How search works now, from Google results to AI answers.",
      "How to pick keywords by what people really want.",
      "How to write pages that rank and get quoted.",
      "How to use Google Search Console, for free.",
      "How to get named by ChatGPT, Claude and Perplexity, and how to check it.",
    ],
    quiet: "And how to share what you learn on X, in your own voice.",
  },
  lessonsHeading: "The 10 lessons",
  audience: {
    heading: "Who it's for",
    items: [
      "You are new to SEO and want a calm place to start.",
      "You have a site and want more people to find it.",
      "You keep hearing \"GEO\" and \"AEO\" and want to know what is real.",
      "You want to share SEO tips on X without sounding like a bot.",
    ],
    notForLabel: "Not for:",
    notFor: "people looking for secret tricks or get-rich-quick tactics.",
  },
  how: {
    heading: "How each lesson works",
    steps: [
      {
        title: "Read.",
        text: "Plain English. Real examples with links.",
      },
      {
        title: "Do.",
        text: "One or two actions you can finish today.",
      },
      {
        title: "Post.",
        text: "Three example posts you can adapt and share on X.",
      },
    ],
  },
  gurus: {
    heading: "Gurus I learned from",
    intro:
      "This course is built from what these SEO accounts post in public. Follow them. Their posts are better than my summaries.",
    people: [
      {
        handle: "@asaio87",
        href: "https://x.com/asaio87",
        text: "Andrei Saioc. Search Console and AI workflows, internal linking, core update recovery.",
      },
      {
        handle: "@hridoyreh",
        href: "https://x.com/hridoyreh",
        text: "Hridoy Reh. Step-by-step SEO tips, free tools for backlinks, technical tips.",
      },
      {
        handle: "@Nick_zv_",
        href: "https://x.com/Nick_zv_",
        text: "Nick Zviadadze. Claude-powered SEO and GEO tips.",
      },
      {
        handle: "@gaganghotra_",
        href: "https://x.com/gaganghotra_",
        text: "Gagan Ghotra. Daily SEO commentary and Google update news.",
      },
      {
        handle: "@seo_bint_ejamil",
        href: "https://x.com/seo_bint_ejamil",
        text: "SEO, AEO and GEO, in short posts.",
      },
      {
        handle: "@ctwtn",
        href: "https://x.com/ctwtn",
        text: "SEO that leads to customers, plus smart doubts about AI tracking.",
      },
      {
        handle: "@Zephyr_hg",
        href: "https://x.com/Zephyr_hg",
        text: "AI setups for ChatGPT, Claude and more.",
      },
      {
        handle: "@Anushkaa1407",
        href: "https://x.com/Anushkaa1407",
        text: "AEO, GSC data and lead gen notes.",
      },
      {
        handle: "@edgar_sanchez",
        href: "https://x.com/edgar_sanchez",
        text: "Weekly digital marketing and AI roundups.",
      },
    ],
    note: "Not affiliated. Numbers and claims in their posts are their own.",
  },
  sources: {
    heading: "Official sources",
    links: [
      {
        href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
        label: "Google's guide to generative AI features in Search",
      },
      {
        href: "https://developers.google.com/search/docs/monitor-debug/search-console-start",
        label: "How to use Search Console",
      },
      {
        href: "https://developers.google.com/search/blog/2026/10/seo-learning-paths",
        label: "Google Search Central learning paths",
      },
    ],
  },
  faq: {
    heading: "FAQ",
    items: [
      {
        question: "Is this free?",
        answer: "Yes. No signup, no payment.",
      },
      {
        question: "Do I need to know SEO already?",
        answer: "No. Day 1 starts from zero. Each new word is explained in one line.",
      },
      {
        question: "How long is each lesson?",
        answer: "About 5 minutes to read and 15 to 20 minutes to do the action.",
      },
      {
        question: "Is SEO still worth it with ChatGPT and AI Overviews?",
        answer:
          "Yes. Google says its AI features are built on its core ranking and quality systems, so good SEO still helps. Day 1 and Day 7 explain this.",
      },
      {
        question: "What is GEO / AEO?",
        answer:
          "Generative engine optimization and answer engine optimization. Both mean getting named inside AI answers. Day 7 explains it.",
      },
      {
        question: "Are the example X posts safe to copy?",
        answer:
          "Use them as a starting point. Change them to match your own tests and your own voice. Never share a result you did not get.",
      },
      {
        question: "Where do the examples come from?",
        answer:
          "Real public posts by SEO accounts on X, read on Nov 27, 2026. Each one is linked. Numbers change over time.",
      },
      {
        question: "Who made this?",
        before:
          "Fahim Reza, from Dhaka. I am learning SEO and AI SEO, and I share the notes here. Find me on X: ",
        link: {
          href: "https://x.com/ifahimreza",
          label: "@ifahimreza",
        },
        after: ".",
      },
    ],
  },
  footer: {
    tagline: "A free 10-day beginner course.",
    day1: "Day 1",
    lessons: "All lessons",
    gurus: "Gurus",
    faq: "FAQ",
    credit: "Built with Next.js. Notes from public X posts and Google's documentation.",
    xLabel: "@ifahimreza on X",
    xHref: "https://x.com/ifahimreza",
  },
} as const;
