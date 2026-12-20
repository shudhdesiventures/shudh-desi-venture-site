# Shudh Desi Venture

Static corporate gifting site built with Astro, React and TypeScript.

## Run locally

```sh
npm install
npm run dev
```

Create the production static site with `npm run build`; Astro writes it to `dist/`.

## Update the content

- Edit `src/data/offerings.ts` to add or revise gifting categories and, when ready, product entries.
- Put optimized product photos in `public/images/` and reference them from the product data.
- Edit `src/data/site.ts` to update contact details and seasonal campaign windows. Add each year's movable festival dates when planning that year's campaign.
- In local development, preview a campaign with `/?theme=diwali` or `/?theme=christmas`.
- The current catalogue artwork is illustrative. Replace it with the separate product photos before launch.

The enquiry form creates prefilled WhatsApp and email drafts. The email destination is currently `hello@example.com`; replace it in `src/data/site.ts` before launch. The visitor reviews and sends the draft in their chosen app.
