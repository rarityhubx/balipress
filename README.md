# BaliPress — Netlify-ready editorial website

A lightweight, responsive editorial website with a Git-based publishing workflow.

## Daily publishing workflow

This project uses **Pages CMS** (https://pagescms.org/) for the editorial interface. This avoids relying on Netlify Identity / Git Gateway, which Netlify currently marks as deprecated.

1. Put this project in a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect that GitHub repository.
3. Netlify should detect `netlify.toml`. Build command: `npm run build`; publish directory: `dist`.
4. Open https://app.pagescms.org/ and sign in with GitHub.
5. Install/authorize the Pages CMS GitHub App for the repository.
6. Pages CMS reads the `.pages.yml` configuration in the project.
7. Open the **Articles** collection to create a story, upload a lead image, set the category/date, write the article, and save.
8. Saving commits the article to GitHub. Netlify detects the commit and rebuilds the website automatically.

You do not need to edit HTML, CSS or JavaScript to publish a story.

## Article fields

- Headline
- Publication date
- Section/category
- Location
- Author
- Short summary
- Main image upload
- Image description (alt text)
- Feature on homepage
- Publishing status (Published or Draft)
- Original source / attribution
- Source URL
- Article body (rich text)

## Local preview

Requires Node.js 20+.

```bash
npm install
npm run build
npx serve dist
```

## Important note about the starter articles

The initial sample stories are editorial mockups based on topics reported by BaliNewsID. They include attribution links and are not presented as original BaliPress reporting. Verify facts, figures, dates and official statements independently before publishing them as real news.

## Updating the site identity

Search for `BALI PRESS`, `balipress.com`, and the tagline in `index.html` / `app.js` if you want to change the branding or connect a different domain.

## Netlify forms

A basic newsletter signup form is included as a Netlify form. Enable form detection in the Netlify site dashboard after deployment if you plan to collect subscribers.


## BaliPress editorial redesign

The current visual direction is a dark, image-led editorial magazine. Top-level sections are Art, Nature, Dine, Luxury, Style and Law. To add or change these sections, update the category options in `.pages.yml` and the navigation/filter labels in `index.html`.


## Current editorial sections

The website navigation, homepage filters and Pages CMS all use the same seven sections: Art, Nature, Culture, Luxury, Dine, Law and Beyond. The top navigation begins with Discover (all stories).

When updating the existing GitHub repository, upload the files and folders from this project at the repository root, preserving their folder structure. Keep `public/uploads/.gitkeep` so the media upload directory remains available. Commit to `main`; Netlify will rebuild automatically.


## Manually curate Editor's Picks

In Pages CMS, edit an article and turn on the `Editor's Pick` field. Save it. Published articles with this field enabled appear in the homepage Editor's Picks section, except stories already shown in the hero and sidebar. Turn it off to remove the article from Editor's Picks. The separate `Feature on homepage` field continues to control the lead feature.


## Homepage structure and promotion banner

The homepage has three editorial levels:
1. Featured stories: articles with `Feature on homepage` enabled (up to four in the hero area).
2. Editor's Picks: up to exactly three manually selected articles using `Editor's Pick`. No category filter buttons or Discover More control appears in this section.
3. Latest Stories: every remaining published article, newest first, excluding articles already shown above.

### Manage the promotional banner in Pages CMS

Open **Promotion banner** in the Pages CMS sidebar. Turn on **Show promotion banner**, upload the three responsive image versions, add the destination URL, and choose whether the link opens in a new tab.

Recommended creative sizes:
- Desktop: 1600 × 320 px
- Tablet: 1024 × 300 px
- Mobile: 750 × 500 px

The banner is hidden until enabled and a desktop image is uploaded. Tablet/mobile image variants are used at their corresponding screen widths; if a variant is omitted, the next available image is used as a fallback. The entire image is clickable and opens the configured destination.


## Recovery update: homepage and single-image banner

This update keeps the homepage in three distinct levels:
- Featured Stories: one lead article selected with `Feature on homepage`; the newest published stories fill up to three supporting sidebar slots. If no article is selected, the newest published story is used as the lead so the hero never appears blank.
- Editor's Picks: up to three manually selected articles using the independent `Editor's Pick` field. These are reserved for this section and excluded from the hero sidebar.
- Latest Stories: all remaining published articles, newest first, excluding stories already shown above.

The Editor's Picks section has no category-filter row and no Discover More button. The top navigation remains available for category browsing.

Promotion Banner in Pages CMS uses ONE landscape image (`image`) plus alt text and destination URL. Recommended artwork: 1920 × 600 px. The same image scales proportionally on all devices without alternate crops or stretching.

When installing an update, replace `.pages.yml`, `index.html`, `app.js`, `build.mjs`, and `styles.css`; keep `content/articles/` and `public/uploads/` unchanged. Update `content/settings/promo-banner.json` to the single-image schema.

## Warm editorial visual refresh

This update changes the site palette to warm blush/cream, deep olive and BaliPress pink, and replaces the text-built wordmark with the supplied transparent logo at `assets/balipress-logo.png`. It preserves the homepage structure, article rendering, Pages CMS configuration, and single-image promotion banner logic from the recovery baseline. When applying to an existing repository, replace `index.html`, `styles.css`, and add `assets/balipress-logo.png`; keep your existing article content, uploads, and CMS-managed data unchanged.


## Logo and navigation scrollbar fix

This package includes `assets/balipress-logo.png`, the supplied BaliPress logo used by both the header and footer. Keep the `assets` folder at the repository root when deploying; do not upload only `index.html` and `styles.css`.

The stylesheet also disables the navigation scrollbar and its arrow controls while preserving all seven navigation links.


## Additional editorial text refinements

- Active Discover navigation text is pink.
- Removed the "THE BALI EDITION" eyebrow and "Bali is the beginning. The world is the story." edition note.
- Removed "INDEPENDENT PERSPECTIVES FROM BALI & BEYOND" from the top strapline while retaining the date element.
- Changed the Editor's Picks side label to "THE STORIES SELECTED BY OUR EDITORS".
- Preserved the supplied logo asset and navigation scrollbar fix.


## Latest correction

- Replaced `assets/balipress-logo.png` with the newly supplied transparent dark-green and pink BaliPress logo. The same asset is used in the header and footer.
- Added responsive top spacing between the navigation and the homepage hero: 38px desktop, 32px tablet, 26px mobile.


## Logo deployment path correction

The BaliPress logo is stored at `public/assets/balipress-logo.png`.
The Netlify build script copies the contents of `public/` into `dist/`, which makes the deployed URL `/assets/balipress-logo.png` available to both the header and footer. Do not put this logo in a root-level `assets/` folder; that folder is not copied by the current build script.
