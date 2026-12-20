# Shudh Desi Venture

Static corporate gifting site built with Astro, React and TypeScript.

## Run locally

```sh
npm install
npm run dev
```

Create the production static site with `npm run build`; Astro writes it to `dist/`.

## GitHub Pages preview

Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the static site at `https://shudhdesiventures.github.io/shudh-desi-venture-site/`. The Pages build uses the repository path; local development continues to run at the root of `localhost:4321`. The custom domain is not configured yet.

## Update the content

- Edit `src/data/categories.ts` to update category and product copy, photos and enquiry links.
- Source product photos are organised in `/Users/sheetu/Downloads/Website Design`. Run `npm run optimize-images` to resize and convert them to WebP in `public/images/` (or pass a different source folder as an argument).
- Product photos are lazy-loaded on category pages; only the first image and the category cover are loaded eagerly.
- Edit `src/data/site.ts` to update contact details and seasonal campaign windows. Add each year's movable festival dates when planning that year's campaign.
- In local development, preview a campaign with `/?theme=diwali` or `/?theme=christmas`.

The enquiry form creates prefilled WhatsApp and email drafts. The visitor reviews and sends the draft in their chosen app. Public contact details currently come from the supplied product catalogue.
