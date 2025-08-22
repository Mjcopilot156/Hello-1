# ShipTrack Logistics (Next.js)

A DTDC-style logistics website built with Next.js App Router, TypeScript and Tailwind CSS.

## Features

- Global layout with navbar and footer
- Pages: Home, Track, Book Pickup, Services, Rates, Locations, About, Contact
- Tracking UI backed by a mock API (`/api/track?id=...`)
- Pickup booking form with client-side validation
- SEO essentials: sitemap.xml, robots.txt, web manifest, metadata
- Custom 404 page

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start # starts production server
```

## Environment

- Set `NEXT_PUBLIC_SITE_URL` to your deployed domain to generate correct sitemap and robots.

## Deploy

- Vercel: push to GitHub and import the repo in Vercel
- Any Node host: run `npm run build && npm run start`

## Notes

- This project uses Next.js 15 with Turbopack and Tailwind.
- The tracking API is mocked; integrate your real provider as needed.
