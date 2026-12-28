# Mohan & Deepika — Wedding Invitation Website

A static, mobile-first interactive wedding invitation built for the traditional South Indian Tamil wedding of **Mohan E** & **Deepika S** on **Thursday, 18 February 2027** in Namakkal, Tamil Nadu.

## Features

- **Section 01 — Cinematic Envelope Opening**: Full-screen ivory envelope with deep maroon `MD` wax seal, jasmine illustrations, 3D hinged flap, rising invitation card, petals/gold particles, and a **Skip Intro** button.
- **Section 02 — Personalized Guest Welcome**: Reads `?guest=` safely as plain text (supports Tamil Unicode, spaces, and special characters) with an optional client-side URL generator to share tailored links via WhatsApp or clipboard.
- **Section 03 — Cinematic Couple Name Reveal**: Editorial typographic reveal with the `MD` monogram, interlocked antique gold wedding rings, jasmine sprays, and Save the Date display (no couple photographs).
- **Section 04 — Live Wedding Countdown**: Real-time second-by-second countdown calculated in `Asia/Kolkata` (`+05:30`), never negative, paired with a letterpress **February 2027** calendar and dynamic pre-wedding / wedding-day / ceremony / post-wedding states.
- **Section 05 — Wedding & Reception Details**: Two distinct visual compositions (temple sanctuary in royal peacock teal with brass kuthuvilakku lamps for the Muhurtham; floral champagne pavilion for the Reception), live status badges (`Upcoming`, `Happening Now`, `Completed`), verified Google Maps links, and RFC 5545 `.ics` calendar downloads with `Asia/Kolkata` timezone definitions.
- **Section 06 — A Personal Letter From Us**: Handwritten-style ivory stationery sheet with full English and Tamil versions.
- **Section 07 — Grand Finale & Sharing**: Deep peacock teal closing experience with subtle golden fireworks, floating petals, WhatsApp sharing (personalized + general link options), Copy Link, native Web Share API fallback, downloadable PNG invitation card, Replay Opening, and Back to Top.
- **Bilingual Support**: Instant English / தமிழ் switching persisted in `localStorage`.
- **Background Music Controls**: Floating Play/Pause and Mute/Unmute controls with smooth fade-in/fade-out and graceful handling when no audio file is supplied.
- **Accessibility & Performance**: Honors `prefers-reduced-motion`, pauses off-screen canvas animations via `IntersectionObserver`, keyboard focus states, safe-area inset support, and zero horizontal overflow from 320px to 1440px+.

## Quick Start

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Configuration

All wedding details and asset paths live in a single file:

- [`src/config/wedding.ts`](src/config/wedding.ts) — Names, date, timings, timezone (`Asia/Kolkata`), venues, Google Maps URLs, monogram, asset registry, and SEO metadata.
- [`src/locales/en.ts`](src/locales/en.ts) & [`src/locales/ta.ts`](src/locales/ta.ts) — All UI copy, headings, status messages, and share text.

## Personalized Guest URL Examples

```text
https://dpkwedsmhn18-02-27.online/?guest=Karthik
https://dpkwedsmhn18-02-27.online/?guest=Priya%20%26%20Family
https://dpkwedsmhn18-02-27.online/?guest=%E0%AE%95%E0%AE%BE%E0%AE%B0%E0%AF%8D%E0%AE%A4%E0%AF%8D%E0%AE%A4%E0%AE%BF%E0%AE%95%E0%AF%8D
```

Guest names are sanitized and rendered strictly as plain text with zero backend storage or third-party tracking.

## Asset Replacement Guide

The site ships with original bespoke SVG/CSS artwork (jasmine sprays, brass kuthuvilakku lamps, temple gopuram etching, interlocking gold rings, Tamil kolam patterns, and silk/paper textures) so every section renders cleanly out of the box with no broken image links.

To add optional custom production assets:

1. **Background Music**: Place your licensed instrumental MP3 (e.g., soft Nadaswaram or Veena instrumental) at `public/audio/wedding-theme.mp3`. Playback starts smoothly after the guest opens the envelope or clicks Play.
2. **Social Preview Image**: `public/og-image.jpg` (1200 × 630 px) is already included. When deploying to your final HTTPS domain, update the `<meta property="og:image">`, `<meta name="twitter:image">`, and `<link rel="canonical">` URLs in `index.html` to absolute HTTPS URLs for reliable WhatsApp preview cards.
3. **Static Fallback Invitation Card**: `public/invitation/mohan-deepika-invitation.png` (1080 × 1520 px) is included. Clicking **Download Invitation Card** dynamically generates a crisp PNG card including the personalized guest name when present.
4. **Local Fonts (Optional Offline Hosting)**: Google Fonts (`Cormorant Garamond`, `Pinyon Script`, `Plus Jakarta Sans`, `Noto Serif Tamil`, `Noto Sans Tamil`) are linked in `index.html`. If you prefer 100% self-hosted fonts, download the licensed `.woff2` files into `public/fonts/` and add `@font-face` rules in `src/styles/theme.css`.

## Deployment

The site is configured for **GitHub Pages + GitHub Actions** with custom domain `https://dpkwedsmhn18-02-27.online` and repository `https://github.com/MohanEswaranl07/dpkmhn2027` (`base: '/'`). See [DEPLOYMENT.md](DEPLOYMENT.md) for the complete step-by-step setup, DNS records, HTTPS enforcement, and rollback guide.

## Testing Checklist

- [ ] Envelope opening animation completes smoothly and **Skip Intro** opens immediately.
- [ ] `?guest=Karthik` and Tamil `?guest=கார்த்திக்` render safely as plain text.
- [ ] Personalization generator produces valid URL-encoded links (no HTML injection).
- [ ] Language toggle switches all headings, events, quiz items, letter, and buttons between English and Tamil and persists on reload.
- [ ] Countdown ticks every second in `Asia/Kolkata`, never shows negative values, and highlights **18 February 2027**.
- [ ] Wedding Ceremony & Reception status badges transition cleanly (`Upcoming` / `Happening Now` / `Completed`).
- [ ] Google Maps buttons open the exact configured venue URLs.
- [ ] **Add to Calendar** downloads valid `.ics` files opening accurately in IST (`Asia/Kolkata`).
- [ ] Background music gracefully reports missing MP3 when absent and fades smoothly once provided.
- [ ] WhatsApp sharing, Copy Link, native Share API fallback, and Download Invitation Card work on mobile and desktop.
- [ ] Responsive layout verified at 320px, 360px, 375px, 390px, 414px, 768px, 1024px, and 1440px without horizontal scroll.
- [ ] Keyboard navigation and `prefers-reduced-motion` honored cleanly.
