/**
 * Static fallback content for News, Announcements, and Events
 * Used when PHP backend is unavailable (e.g., on Vercel static deployment)
 * Content is managed through source files - edit this file to update content
 */

import type {
  CmsNewsArticle,
  CmsAnnouncement,
  CmsEvent,
  CmsNewsCategory,
  AnnouncementPriority,
  PublishStatus,
} from '../types/cms';

/**
 * Static News Articles
 * Add new articles by inserting objects into this array
 * Images should be placed in public/media/news/ and thumbnails in public/media/news/thumbs/
 */
export const staticNewsArticles: CmsNewsArticle[] = [
  // Example structure - replace with actual content when available
  // {
  //   id: 'news-sample-1',
  //   title: 'Beccan School Celebrates Academic Excellence',
  //   slug: 'academic-excellence-2024',
  //   summary: 'Students achieve outstanding results in national examinations.',
  //   content: 'Full article content here...',
  //   coverImageUrl: '/media/news/academic-excellence-2024.jpg',
  //   coverThumbnailUrl: '/media/news/thumbs/academic-excellence-2024.webp',
  //   category: 'Academic News',
  //   status: 'published',
  //   createdAt: '2024-06-15T10:00:00Z',
  //   updatedAt: '2024-06-15T10:00:00Z',
  //   publishedAt: '2024-06-15T10:00:00Z',
  // },
];

/**
 * Static Announcements
 * Add new announcements by inserting objects into this array
 */
export const staticAnnouncements: CmsAnnouncement[] = [
  // Example structure - replace with actual content when available
  // {
  //   id: 'ann-sample-1',
  //   title: 'Term 3 Fee Schedule Released',
  //   message: 'Parents are reminded that Term 3 fees are due by 15th September. Please contact the school office for payment options.',
  //   priority: 'Important',
  //   status: 'published',
  //   createdAt: '2024-08-01T00:00:00Z',
  //   publishedAt: '2024-08-01T00:00:00Z',
  //   expiresAt: '2024-09-30T23:59:59Z',
  //   updatedAt: '2024-08-01T00:00:00Z',
  //   isExpired: false,
  // },
];

/**
 * Static Events
 * Add new events by inserting objects into this array
 */
export const staticEvents: CmsEvent[] = [
  // Example structure - replace with actual content when available
  // {
  //   id: 'evt-sample-1',
  //   title: 'Annual Sports Day',
  //   description: 'Full day of track, field, and team events for all year groups. Parents welcome to attend.',
  //   eventDate: '2024-07-12',
  //   startTime: '08:00',
  //   endTime: '15:00',
  //   venue: 'Beccan School Compound, Dodowa',
  //   coverImageUrl: '/media/events/sports-day-2024.jpg',
  //   coverThumbnailUrl: '/media/events/thumbs/sports-day-2024.webp',
  //   status: 'published',
  //   createdAt: '2024-06-01T00:00:00Z',
  //   updatedAt: '2024-06-01T00:00:00Z',
  //   isUpcoming: true,
  // },
];

/**
 * Helper functions to filter static content
 */

export function getStaticNewsArticles(category?: string): CmsNewsArticle[] {
  let articles = staticNewsArticles.filter((a) => a.status === 'published');
  if (category && category !== 'All') {
    articles = articles.filter((a) => a.category === category);
  }
  return articles;
}

export function getStaticAnnouncements(): CmsAnnouncement[] {
  const now = new Date().toISOString();
  return staticAnnouncements.filter(
    (a) => a.status === 'published' && (a.expiresAt === null || a.expiresAt > now)
  );
}

export function getStaticEvents(): { upcoming: CmsEvent[]; past: CmsEvent[]; items: CmsEvent[] } {
  const now = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const published = staticEvents.filter((e) => e.status === 'published');
  const upcoming = published.filter((e) => e.eventDate >= now);
  const past = published.filter((e) => e.eventDate < now);
  return { upcoming, past, items: published };
}

export function getStaticNewsArticleBySlug(slug: string): CmsNewsArticle | null {
  return staticNewsArticles.find((a) => a.slug === slug && a.status === 'published') || null;
}

// Type guards for content availability
export function hasStaticNewsContent(): boolean {
  return staticNewsArticles.some((a) => a.status === 'published');
}

export function hasStaticAnnouncementsContent(): boolean {
  const now = new Date().toISOString();
  return staticAnnouncements.some(
    (a) => a.status === 'published' && (a.expiresAt === null || a.expiresAt > now)
  );
}

export function hasStaticEventsContent(): boolean {
  return staticEvents.some((e) => e.status === 'published');
}