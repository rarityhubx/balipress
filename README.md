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


## Single responsive promotion banner image

Promotion Banner in Pages CMS uses one image field (`banner_image`) for desktop, tablet and mobile. Upload one wide landscape image, recommended 1920 × 600 px (16:5). The website displays the same image proportionally at every viewport width (`width: 100%; height: auto`) so the full composition remains visible without device-specific crops. Set the destination URL to make the full banner clickable.
