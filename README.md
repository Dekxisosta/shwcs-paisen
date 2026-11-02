# Paisen Mutt

<div align="center">
  <img src="docs/icon.svg" alt="Paisen Mutt Logo" width="120" height="120" />
  
  <p>A modern pet grooming and care website built with Next.js, featuring smooth animations, responsive design, and an intuitive booking system.</p>

  ![Next.js](https://img.shields.io/badge/Next.js-16.0.0-black?style=flat-square&logo=next.js)
  ![React](https://img.shields.io/badge/React-19.0.0-61dafb?style=flat-square&logo=react)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.6.0-3178c6?style=flat-square&logo=typescript)
</div>

## Preview

<div align="center">
  <img src="docs/_landing.png" alt="Landing Page Preview" width="100%" />
</div>

## Features

- Server-side rendering with Next.js App Router
- TypeScript for type safety
- Responsive design with mobile-first approach
- Interactive components with scroll animations
- Multi-step booking form
- Video gallery with autoplay on scroll
- Parallax effects with reduced motion support
- Contact form integration
- SEO optimized

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
paisen-mutt-next/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page with all sections
│   ├── globals.css         # Global styles
│   └── icon.tsx            # Dynamic favicon
├── assets/
│   └── images/
│       └── icon.svg        # Logo and branding assets
├── components/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── How.tsx
│   │   ├── Services.tsx
│   │   ├── Packages.tsx
│   │   ├── Gallery.tsx
│   │   ├── Groomers.tsx
│   │   ├── Branches.tsx
│   │   ├── Book.tsx
│   │   └── Contact.tsx
│   ├── Header.tsx          # Navigation with mobile menu
│   ├── BookingForm.tsx     # Multi-step booking form
│   ├── ContactForm.tsx     # Contact form
│   ├── GalleryVideo.tsx    # Video player with autoplay
│   ├── HowVideos.tsx       # Background video loops
│   ├── Parallax.tsx        # Scroll parallax effect
│   └── ...                 # Other UI components
├── lib/
│   └── data.ts             # Static data and content
└── public/
    └── media/              # Images and videos
```

## Components

### Client Components

- **Header**: Mobile-friendly navigation with scroll spy
- **BookingForm**: 4-step booking flow with validation
- **ContactForm**: Contact form with submission handling
- **GalleryVideo**: Auto-playing video on viewport intersection
- **HowVideos**: Looping background video clips
- **Parallax**: Scroll-based parallax with accessibility support

### Server Components

- **Sections**: All page sections render on the server
- **Decor**: Decorative elements and dividers
- **UI Components**: Medals, icons, headings, and footers

## Media Assets

Media files in `public/media/`:
- Hero image (WebP format)
- Background videos (MP4 format)
- Gallery videos with poster images
- Optimized for web delivery

External images use `referrerPolicy="no-referrer"` for third-party hosted content. Replace with local assets in production.

## Technologies

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5.6
- **Styling**: CSS with CSS Variables
- **Fonts**: Fredoka and Nunito via next/font
- **Animations**: CSS transforms and scroll-based interactions

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Respects `prefers-reduced-motion` for accessibility

## License

All rights reserved.

## Acknowledgments

Converted from a single-file HTML implementation to a modern Next.js architecture with improved performance, maintainability, and developer experience.
