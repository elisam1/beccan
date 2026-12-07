# Beccan School Website

Premium, modern, photography-led school website for Beccan School in Dodowa, Greater Accra Region, Ghana.

## 🎨 Brand Identity

| Colour | Hex | Purpose |
|--------|-----|---------|
| **Royal Purple** | `#54247F` | Primary brand colour |
| **White** | `#FFFFFF` | Backgrounds & clean layouts |
| **Warm Gold** | `#E9B83F` | Highlights, CTAs, accents |
| **Deep Plum** | `#30203F` | Dark sections, footer, contrast |
| **African Teal** | `#168C83` | Secondary accent, WhatsApp buttons |

**Typography:**
- Display: Cormorant Garamond (500/600/700, italic)
- UI/Body: Plus Jakarta Sans (400/500/600/700)

---

## ✨ Phase 3 Features (Latest)

### Performance Optimizations
- **Responsive Images:** AVIF/WebP/JPEG with `srcset` (400/800/1200/1600w)
- **Lazy Loading:** Native `loading="lazy"` on all images
- **Video Optimization:** MP4 with extracted frame posters, native controls
- **Image Compression:** `vite-plugin-imagemin` (WebP quality 80, mozjpeg 80)
- **Build-time Optimization:** `scripts/optimize-images.mjs` generates all variants

### SEO & Structured Data
- **Per-page Meta:** Title, description, Open Graph, Twitter Cards
- **Canonical URLs:** Automatic per-route
- **JSON-LD Structured Data:**
  - Organization (EducationalOrganization)
  - School (School)
  - WebPage / Article (per page type)
  - BreadcrumbList (all pages)
  - FAQPage (Admissions)
- **Sitemap & robots.txt:** Auto-generated at build (`scripts/generate-sitemap.mjs`)

### Accessibility (WCAG 2.1 AA)
- Semantic HTML5 landmarks
- Focus-visible states (Gold `#E9B83F` outline)
- Skip-to-content link
- 44px minimum touch targets
- Reduced motion support (`prefers-reduced-motion`)
- Keyboard navigation (arrows in Gallery lightbox, Esc to close)
- ARIA labels on interactive elements
- Alt text on all images/videos

### Security
- No secrets in source code
- PHP backend: CSRF protection, rate limiting, secure sessions
- Media serving with auth gate (published vs draft)
- Secure file upload validation (MIME, dimensions, size)
- Dependency audit (npm audit, monitored)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Local Development

```bash
# Install dependencies
npm install --legacy-peer-deps

# Terminal 1: Start PHP backend (port 8080)
cd /path/to/beccan-main
php -S 127.0.0.1:8080 -t public_html

# Terminal 2: Start Vite frontend (port 3000)
VITE_PHP_API_URL=http://127.0.0.1:8080 npm run dev
```

Open http://localhost:3000

### Production Build (cPanel/Namecheap)

```bash
npm run build:cpanel
```

This creates a production-ready `public_html/` directory alongside your `private/` directory.

**Deploy to cPanel:**
1. Upload `private/` to `/home/<cpanel_user>/` (above `public_html`)
2. Upload `public_html/` contents to `/home/<cpanel_user>/public_html/`
3. Set permissions:
   - `private/` directories: `750`
   - `private/` files: `640`
   - `public_html/`: `755`

## 📝 Content Management Workflow

Since there is **no admin portal**, you manage content by editing source files and redeploying.

### 1. Add a Photograph to Gallery

**Step 1:** Place original image in source folder
```
public/media/gallery/events/
└── school-celebration-2024.jpg   (original, any size up to 6MB)
```

**Step 2:** Run image optimization (generates WebP, AVIF, responsive sizes)
```bash
node scripts/optimize-images.mjs
```
This creates:
```
public/media/gallery/events/
├── school-celebration-2024.jpg          (original)
├── school-celebration-2024.webp         (WebP, original size)
├── school-celebration-2024.avif         (AVIF, original size)
├── school-celebration-2024-400w.webp    (responsive 400w)
├── school-celebration-2024-800w.webp    (responsive 800w)
├── school-celebration-2024-1200w.webp   (responsive 1200w)
├── school-celebration-2024-1600w.webp   (responsive 1600w)
└── (JPEG fallbacks at each size)
```

**Step 3:** Add metadata in `src/data/galleryData.ts`
```typescript
export const galleryImages: GalleryItem[] = [
  // ... existing images
  {
    id: 'event-celebration-2024',
    title: 'School Celebration 2024',
    category: 'Events & Celebrations',
    dateLabel: 'March 2024',
    imageUrl: '/media/gallery/events/school-celebration-2024.jpg',
    imageAlt: 'School celebration at Beccan School',
    baseName: 'school-celebration-2024',      // filename without extension
    imageDir: '/media/gallery/events',        // directory path
    responsive: true,                         // enables srcset
  },
];
```

**Step 4:** Build & deploy
```bash
npm run build:cpanel
# Upload updated public_html/ to cPanel
```

---

### 2. Add a Video

**Step 1:** Place video file in source folder
```
public/media/videos/
└── sports-football-highlights.mp4   (original, max 5MB recommended)
```

**Step 2:** Generate poster (first frame) — use `scripts/extract-video-poster.mjs` or ffmpeg
```
public/media/videos/posters/
└── sports-football-highlights.jpg   (extracted first frame)
```

**Step 3:** Run image optimization on poster
```bash
node scripts/optimize-images.mjs
```

**Step 4:** Reference in gallery data with `isVideo: true`
```typescript
{
  id: 'sports-football-2024',
  title: 'Inter-School Football Tournament',
  category: 'Sports & Athletics',
  dateLabel: 'March 2024',
  imageUrl: '/media/videos/posters/sports-football-highlights.jpg',
  imageAlt: 'Beccan School football match highlights',
  videoUrl: '/media/videos/sports-football-highlights.mp4',
  videoPoster: '/media/videos/posters/sports-football-highlights.jpg',
  isVideo: true,
}
```

---

### 3. SEO Meta Tags (Per Page)

Each page uses the `useSEO` hook for automatic meta tag management:

```typescript
import { useSEO } from '../hooks/useSEO';

export function AboutPage() {
  useSEO({
    title: 'About Beccan School',
    description: 'Learn about Beccan School in Dodowa, Ghana — our motto, vision, mission, core values, and school anthem.',
    path: '/about',
    image: '/media/hero/hero-celebration-2023.jpg',
    type: 'website',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'About Us', url: '/about' },
    ],
  });
  // ...
}
```

**Generated automatically:**
- `<title>`, `<meta name="description">`
- Open Graph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`
- Twitter Cards: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
- Canonical URL
- JSON-LD Structured Data (Organization, WebPage/Article, Breadcrumbs)
- Preconnect/DNS-prefetch hints

**For news articles (type: 'article'):**
```typescript
useSEO({
  title: article.title,
  description: article.summary,
  path: `/news/${article.slug}`,
  image: article.coverImageUrl,
  type: 'article',
  publishedTime: article.publishedAt,
  modifiedTime: article.updatedAt,
  author: 'Beccan School',
  section: article.category,
  breadcrumbs: [...],
});
```

---

### 3. Publish a News Article

**Step 1:** Add cover image
```
public/media/news/
├── academic-awards-2024.jpg
└── thumbs/
    └── academic-awards-2024.webp
```

**Step 2:** Create article in `src/content/news/academic-awards-2024.json`
```json
{
  "id": "academic-awards-2024",
  "title": "Beccan Students Excel at Regional Science Fair",
  "slug": "academic-awards-2024",
  "summary": "Three students win top honours at the Greater Accra Regional Science Competition.",
  "content": "Full article content here...",
  "coverImageUrl": "/media/news/academic-awards-2024.jpg",
  "coverThumbnailUrl": "/media/news/thumbs/academic-awards-2024.webp",
  "category": "Achievements",
  "status": "published",
  "publishedAt": "2024-06-15T10:00:00Z",
  "updatedAt": "2024-06-15T10:00:00Z"
}
```

**Step 3:** Add to news index in `src/data/newsData.ts`
```typescript
export const newsIndex: NewsIndexItem[] = [
  {
    id: 'academic-awards-2024',
    title: 'Beccan Students Excel at Regional Science Fair',
    slug: 'academic-awards-2024',
    category: 'Achievements',
    publishedAt: '2024-06-15T10:00:00Z',
  },
  // ... other articles
];
```

---

### 4. Add a School Event

**Step 1:** Add cover image (same as news)

**Step 2:** Add event in `src/data/eventsData.ts`
```typescript
export const events: Event[] = [
  {
    id: 'sports-day-2024',
    title: 'Annual Sports Day',
    description: 'Full day of track, field, and team events for all year groups.',
    eventDate: '2024-07-12',
    startTime: '08:00',
    endTime: '15:00',
    venue: 'Beccan School Compound, Dodowa',
    coverImageUrl: '/media/events/sports-day-2024.jpg',
    coverThumbnailUrl: '/media/events/thumbs/sports-day-2024.webp',
    status: 'published',
  },
];
```

---

### 5. Update Announcements

Edit `src/data/announcementsData.ts`:
```typescript
export const announcements: Announcement[] = [
  {
    id: 'term-3-fees',
    title: 'Term 3 Fee Schedule Released',
    message: 'Parents are reminded that Term 3 fees are due by 15th September...',
    priority: 'Important', // 'Normal' | 'Important' | 'Urgent'
    status: 'published',
    publishedAt: '2024-08-01T00:00:00Z',
    expiresAt: '2024-09-30T23:59:59Z',
  },
];
```

---

### 6. Update School Information

Edit `src/data/schoolData.ts`:
- Contact details (phone, email, WhatsApp)
- Vision, mission, motto
- School profile & history
- Core values
- Anthem

---

## 📁 Project Structure

```
beccan-main/
├── public/
│   ├── media/
│   │   ├── hero/              # Homepage hero images/videos
│   │   ├── gallery/           # Gallery images by category
│   │   │   ├── sports/
│   │   │   ├── events/
│   │   │   ├── academics/
│   │   │   ├── student-life/
│   │   │   ├── facilities/
│   │   │   └── teachers/
│   │   ├── news/              # News cover images
│   │   ├── events/            # Event cover images
│   │   └── videos/            # Video files + posters
│   └── src/assets/images/     # Static build assets
├── src/
│   ├── components/
│   │   ├── cards/             # FacilityCard, NewsCard, GalleryCard
│   │   ├── common/            # Shared: SchoolWordmark, SectionHeading, etc.
│   │   ├── forms/             # AdmissionEnquiryForm, ContactEnquiryForm
│   │   ├── gallery/           # GalleryLightbox
│   │   ├── layout/            # SiteLayout, PageBanner
│   │   └── navigation/        # Header, Footer, MobileDrawer
│   ├── pages/                 # All public pages
│   ├── data/                  # Content data (gallery, news, events, etc.)
│   ├── services/              # cmsApi, schoolRepository
│   ├── types/                 # TypeScript types
│   ├── utils/                 # formatting, whatsapp, validation
│   ├── hooks/                 # useDocumentMeta
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Tailwind + brand tokens
├── private/                   # PHP backend (cPanel only)
│   ├── config/                # admin.json, settings.json
│   ├── data/                  # JSON storage
│   ├── media/                 # Private uploaded media
│   ├── lib/                   # PHP libraries
│   └── cli/                   # Setup scripts
├── public_html/               # cPanel web root (built output)
├── scripts/prepare-cpanel.mjs
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🔧 Key Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (port 3000) |
| `npm run build` | Production build to `dist/` (+ sitemap.xml, robots.txt) |
| `npm run build:cpanel` | Build + prepare `public_html/` for cPanel |
| `npm run preview` | Preview production build locally |
| `npm run lint` | TypeScript type check |
| `node scripts/optimize-images.mjs` | Generate WebP/AVIF/responsive variants |
| `node scripts/generate-sitemap.mjs` | Generate sitemap.xml & robots.txt |

---

## 📦 Deployment Notes

### cPanel (Production) — **Required for PHP Backend**
- **Frontend:** Static files in `public_html/`
- **Backend:** PHP API in `public_html/api/`
- **Private data:** `private/` above web root (secure)
- **Media:** Served via `/api/media/serve.php` with auth gate
- **SSL:** Enable AutoSSL/Let's Encrypt + HTTPS redirect in `.htaccess`

> **⚠️ Critical:** This application **requires PHP hosting**. See [HOSTING_ANALYSIS.md](HOSTING_ANALYSIS.md) for full architecture review and hosting platform comparison.

### Vercel (Preview Only)
- Can host frontend only
- PHP API will not work
- Use for design reviews, not production

---

## ♿ Accessibility (WCAG 2.1 AA)

- ✅ Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`)
- ✅ Focus-visible states (Gold `#E9B83F` outline, 2px offset)
- ✅ Skip-to-content link (first focusable element)
- ✅ Reduced motion support (`prefers-reduced-motion: reduce`)
- ✅ Alt text on all images and videos
- ✅ Keyboard navigation (Tab, Enter, Space, Arrow keys, Esc)
- ✅ 44px minimum touch targets on all interactive elements
- ✅ ARIA labels on icon-only buttons and links
- ✅ Proper heading hierarchy (h1 → h2 → h3)
- ✅ Color contrast ratios ≥ 4.5:1 (text), ≥ 3:1 (UI)
- ✅ Form labels associated with inputs (`htmlFor` / `id`)
- ✅ Live regions for form status (`aria-live="polite"`)
- ✅ Dialog/modal accessibility (`role="dialog"`, `aria-modal="true"`, focus trap)

---

## 📄 License

Proprietary — Beccan School. All rights reserved.