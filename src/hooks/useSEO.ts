import { useEffect } from 'react';
import { generatePageSEO, generateBreadcrumbStructuredData, PageSEOData } from '../utils/seo';

interface SEOProps extends PageSEOData {
  breadcrumbs?: Array<{ name: string; url: string }>;
  additionalStructuredData?: object[];
}

function upsertMetaTag(
  selector: string,
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, otherAttrs?: Record<string, string>) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
  if (otherAttrs) {
    Object.entries(otherAttrs).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
  }
}

function upsertStructuredData(data: object, id: string) {
  let element = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (!element) {
    element = document.createElement('script');
    element.setAttribute('type', 'application/ld+json');
    element.setAttribute('id', id);
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

function removeMetaTag(selector: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.remove();
}

function removeLinkTag(rel: string) {
  const element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (element) element.remove();
}

function removeStructuredData(id: string) {
  const element = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (element) element.remove();
}

export function useSEO({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  section,
  tags,
  breadcrumbs,
  additionalStructuredData = [],
}: SEOProps) {
  useEffect(() => {
    const seo = generatePageSEO({
      title,
      description,
      path,
      image,
      type,
      publishedTime,
      modifiedTime,
      author,
      section,
      tags,
    });

    // Title
    document.title = seo.title;

    // Basic meta tags
    upsertMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    upsertMetaTag('meta[name="viewport"]', 'name', 'viewport', 'width=device-width, initial-scale=1');
    upsertMetaTag('meta[name="theme-color"]', 'name', 'theme-color', '#30203F');

    // Open Graph
    Object.entries(seo.ogData).forEach(([property, content]) => {
      upsertMetaTag(`meta[property="${property}"]`, 'property', property, content);
    });

    // Twitter
    Object.entries(seo.twitterData).forEach(([name, content]) => {
      upsertMetaTag(`meta[name="${name}"]`, 'name', name, content);
    });

    // Canonical
    upsertLinkTag('canonical', seo.canonicalUrl);

    // Preconnect for performance
    upsertLinkTag('preconnect', 'https://fonts.googleapis.com', { crossorigin: 'anonymous' });
    upsertLinkTag('preconnect', 'https://fonts.gstatic.com', { crossorigin: 'anonymous' });
    upsertLinkTag('dns-prefetch', 'https://wa.me');

    // Structured Data - Main
    upsertStructuredData(seo.structuredData, 'structured-data-main');

    // Structured Data - Breadcrumbs
    if (breadcrumbs?.length) {
      const breadcrumbData = generateBreadcrumbStructuredData(breadcrumbs);
      upsertStructuredData(breadcrumbData, 'structured-data-breadcrumbs');
    }

    // Additional structured data
    additionalStructuredData.forEach((data, index) => {
      upsertStructuredData(data, `structured-data-extra-${index}`);
    });

    // Cleanup function
    return () => {
      // Remove meta tags that might conflict with other pages
      removeMetaTag('meta[name="description"]');
      removeMetaTag('meta[property="og:title"]');
      removeMetaTag('meta[property="og:description"]');
      removeMetaTag('meta[property="og:url"]');
      removeMetaTag('meta[property="og:image"]');
      removeMetaTag('meta[property="og:type"]');
      removeMetaTag('meta[property="og:site_name"]');
      removeMetaTag('meta[property="og:locale"]');
      removeMetaTag('meta[name="twitter:card"]');
      removeMetaTag('meta[name="twitter:site"]');
      removeMetaTag('meta[name="twitter:url"]');
      removeMetaTag('meta[name="twitter:title"]');
      removeMetaTag('meta[name="twitter:description"]');
      removeMetaTag('meta[name="twitter:image"]');
      removeMetaTag('meta[name="twitter:image:alt"]');
      removeMetaTag('meta[property="article:published_time"]');
      removeMetaTag('meta[property="article:modified_time"]');
      removeMetaTag('meta[property="article:author"]');
      removeMetaTag('meta[property="article:section"]');
      removeMetaTag('meta[property="article:tag"]');

      removeLinkTag('canonical');
      removeStructuredData('structured-data-main');
      removeStructuredData('structured-data-breadcrumbs');
      additionalStructuredData.forEach((_, index) => {
        removeStructuredData(`structured-data-extra-${index}`);
      });
    };
  }, [
    title,
    description,
    path,
    image,
    type,
    publishedTime,
    modifiedTime,
    author,
    section,
    tags,
    breadcrumbs,
    additionalStructuredData,
  ]);
}

// Re-export for convenience
export { generatePageSEO, generateBreadcrumbStructuredData } from '../utils/seo';
export type { PageSEOData } from '../utils/seo';