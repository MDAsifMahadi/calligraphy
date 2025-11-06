# Calligraphy – Single Page Next.js Site

A sleek single-page site for showcasing and selling calligraphy. Built with Next.js (App Router) and Tailwind CSS.

## Requirements
- Node.js 18+

## Getting Started
```bash
npm install
npm run dev
```
Visit `http://localhost:3000`.

## Replace Demo Content
- Hero background image: Open `components/Hero.tsx` and replace the Unsplash URL with your own image in `/public` (e.g. `/hero.jpg`) and remove the blur/overlays if you prefer.
- Gallery items: Edit `components/Gallery.tsx` `items` array to update titles, prices, and images.
- Footer info: Update contact details in `components/Footer.tsx`.

## Design Notes
- Sticky header appears after slight scroll and includes in-page anchors.
- Smooth scroll is enabled globally via `app/globals.css`.
- Remote images from Unsplash are allowed in `next.config.ts`. If you host images locally, you can remove `remotePatterns`.

## Deploy
```bash
npm run build
npm start
```



