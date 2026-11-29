# Search presence checklist

Audit performed on November 29, 2026. Search rankings vary by search engine, location, and time; no website can guarantee exclusive ownership of results for a name or its variations.

## What the audit found

- The exact-name search already surfaces the official website, GitHub, LinkedIn, X, Medium, Microsoft, AWS, and other public profiles.
- The official website ranked prominently, but its search snippet still contained outdated student-era content.
- The homepage title described the Google-inspired theme instead of Sabyasachi's professional identity.
- The homepage had no main heading, canonical URL, social-sharing metadata, or structured profile data.
- `robots.txt` was outside Next.js's `public` directory and therefore returned 404. No sitemap was available.
- The old GitHub Pages website still contains outdated portfolio content and appears in results alongside the current site.

## Changes in this source

- Professional, name-first titles and unique descriptions for all public pages.
- Self-referencing canonical URLs using `https://www.sabyasachiseal.com`, matching the live domain redirect.
- Open Graph and X sharing metadata with a verified 1200 × 630 image.
- A visible name and professional introduction on the homepage.
- `ProfilePage`, `Person`, and `WebSite` JSON-LD linking official public profiles.
- Published `robots.txt` and a sitemap containing canonical public URLs.
- English document language and a descriptive decorative-logo alt treatment.
- Accessible labels for the theme and site-information controls.
- Verified 390-pixel mobile layout with no horizontal overflow.

## Verification

- `yarn build`: passed.
- TypeScript and formatting checks for changed files: passed.
- All public routes return 200 with unique titles, descriptions, and canonical URLs.
- Homepage JSON-LD parses correctly and links `ProfilePage` to the matching `Person` entity.
- Lighthouse: SEO 100/100, Best Practices 100/100, Accessibility 95/100.
- Full lint remains blocked by the pre-existing top-level `prettier/prettier` property in `.eslintrc.json`; unrelated legacy navigation, hook, and typing warnings were not changed.
- The project's `next export` command still requires an image-loader configuration decision; production `next build` and `next start` work with the current settings.

## After deploying

1. Open Google Search Console for the existing verified property and inspect `https://www.sabyasachiseal.com/`.
2. Use **Request indexing** for the homepage, then for important changed pages if needed.
3. Submit `https://www.sabyasachiseal.com/sitemap.xml` under **Sitemaps**.
4. Check **Pages** and **Performance** after recrawling. Search snippets may take several days or longer to update; requesting indexing does not guarantee a ranking or snippet change.
5. Test the homepage with Google's [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/).
6. In the old `sabyasachi-seal.github.io` repository, permanently redirect visitors to the new site and remove or update outdated content. Do not simply add a canonical tag while leaving visitors on a duplicate site; a server-side or meta-refresh redirect is preferable for this retired site.
7. Keep the spelling **Sabyasachi Seal**, current role, professional bio, and website link consistent across GitHub, LinkedIn, X, Medium, AWS, LeetCode, and other owned profiles. In particular, replace outdated undergraduate-focused descriptions and link back to the canonical website.
8. If profiles support it, link GitHub and LinkedIn to the exact canonical address, `https://www.sabyasachiseal.com/`.

## Avoid

- Pages created only to target misspellings or near-identical keyword variations.
- Hidden text, repeated name lists, purchased links, or claims of an official status that cannot be verified.
- Publishing the outdated portfolio as another competing version of the website.
