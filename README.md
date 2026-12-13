# TEDx Mukalla Youth

A bilingual Next.js site for the TEDx Mukalla Youth Coming Soon page. English is served at `/` and Arabic at `/ar`. The site uses local messages and assets.

## Local development

Use Node.js 22.13 or later and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Update the copy in `messages/en.json` and `messages/ar.json`. Set `NEXT_PUBLIC_SITE_URL` to the deployed site origin so canonical links, `/robots.txt`, and `/sitemap.xml` use the correct domain.

## Checks and production

```sh
pnpm lint
pnpm build
pnpm start
```

Deploy to a host that supports a Next.js server. Locale routing uses Next.js Proxy. The project requires no Laravel API, database, or API credentials.

IBM Plex Sans Arabic is bundled under the SIL Open Font License. The license is in `public/fonts/ibm-plex-sans-arabic/OFL.txt`.
