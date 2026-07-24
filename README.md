# AL TENEIJI COMPUTER TRADING LLC — Home Page

A premium, futuristic enterprise IT solutions website for **AL TENEIJI COMPUTER TRADING LLC** (Dubai, UAE), built with a dark, technology-driven visual identity.

## Tech Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS** (custom enterprise theme)
- **Framer Motion** (animations & micro-interactions)
- **React Icons**
- SEO optimized (metadata, OpenGraph, JSON-LD) · fully responsive · lazy-loaded images

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Structure

```
src/
├── app/
│   ├── layout.tsx        # fonts, SEO metadata, JSON-LD
│   ├── page.tsx          # home page composition
│   └── globals.css       # theme tokens, glass/glow/grid utilities
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # Hero, Solutions, Brands, WhyChooseUs,
│   │                       Industries, DigitalExperience, Process,
│   │                       SuccessStories, ConsultationCTA, ContactPreview
│   └── ui/               # Logo, Reveal, Particles, Counter,
│                           SectionHeading, WhatsAppButton
└── lib/site.ts           # company info & nav links
public/images/            # SVG placeholder imagery (swap with real assets)
```

## Customization

- **Brand colors & animations:** `tailwind.config.ts`
- **Company details** (phone, email, WhatsApp, location, hours): `src/lib/site.ts`
- **Imagery:** replace the SVG placeholders in `public/images/` with real photography (keep the same file names/paths).
