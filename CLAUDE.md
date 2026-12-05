# Step2Cloud website

Static marketing site + blog for Step2Cloud (step2cloud.ca). Built with
[Eleventy (11ty)](https://www.11ty.dev/) because it reads Markdown with
frontmatter natively (fits the article format below with no custom parsing)
and outputs plain static HTML with no client framework, which keeps the site
fast, accessible, and simple to deploy on Cloudflare Pages.

## Project rules (do not deviate without asking the user)

- **No invented content.** Never add testimonials, clients, certifications,
  partnerships, or statistics that the user hasn't given you. Never describe
  Step2Cloud or anyone there as CPAs.
- **No admin panel / CMS.** Articles are Markdown files edited by hand (or by
  Claude, with approval) — never add a web-based editor or admin UI.
- **No blog form.** The Contact page has a form (name/email/service/message)
  that submits via FormSubmit.co to `site.email` — no backend, no admin
  panel. Still no phone number anywhere (the user doesn't want one listed).
  Don't add another third-party form/email service without asking.
- **No paid services without asking.** Cloudflare Pages free plan, GitHub
  free plan, FormSubmit.co free plan. Flag it before introducing anything
  with a cost.
- **Ask before:** pushing to GitHub, deploying, or changing any DNS/nameserver
  record. Always check existing DNS records (especially MX, SPF, DKIM — the
  user's email) before proposing any change, and show the before/after.

## Structure

```
src/
  _data/site.js        site-wide data: name, url, email, phone, city, description
  _includes/base.njk   page shell (nav, footer, SEO meta tags)
  _includes/post.njk   blog article layout
  css/style.css        all styles (colors/fonts/layout carried over from the
                        original design draft, step2cloud-draft.html)
  index.njk             Home        → /
  services.njk          Services    → /services/
  about.njk              About      → /about/
  contact.njk            Contact    → /contact/
  blog/index.njk         Blog list  → /blog/
  blog/category.njk      Category pages (paginated over collections.categories)
                                     → /blog/category/<slug>/
  posts/*.md              Articles  → /blog/<filename-slug>/
  posts/posts.11tydata.js Shared post config (layout, permalink, description)
  sitemap.njk            → /sitemap.xml
  feed.njk               → /feed.xml (RSS)
eleventy.config.js       Eleventy config: collections, filters, RSS plugin
```

`step2cloud-draft.html` at the repo root is the original single-file design
draft — kept for reference only, not part of the build.

## Adding and publishing an article

1. Create a new file in `src/posts/`, named for the slug you want, e.g.
   `src/posts/five-questions-before-cloud-migration.md`.
2. Frontmatter (all fields required):
   ```yaml
   ---
   title: Five questions to ask before moving to the cloud
   date: 2026-03-01
   category: Cloud
   summary: A one- or two-sentence summary used on the blog list and in the RSS feed.
   draft: true
   ---
   Article body in Markdown goes here.
   ```
3. While `draft: true`, the post has no public URL — it's excluded from the
   blog list, its category page, the sitemap, and the RSS feed. It's invisible
   on the built site.
4. When the user asks for an article: write it with `draft: true`, show the
   full text to the user in chat, and wait for explicit approval.
5. Only after approval: set `draft: false`. The next build will add it to the
   blog list, generate its article page, add/update its category page, and
   include it in the sitemap and RSS feed. Categories are not a fixed list —
   whatever string you put in `category` gets its own `/blog/category/<slug>/`
   page automatically.
6. Don't push the change to GitHub without asking first, per the project
   rules above.

## Build / preview

```bash
npm install          # first time only
npx @11ty/eleventy --serve --port=8181   # local preview with live reload
npx @11ty/eleventy                        # one-off production build → _site/
```

## Placeholders still in the site

`src/_data/site.js` has real email, city, and founder name. `src/about.njk`
no longer carries a TODO — the user chose to drop the
background/experience/certifications paragraph rather than provide it. If
they later want it added, write it from what they give you; never invent
it. There is intentionally no phone number anywhere on the site.
