import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { PageBanner } from '../components/layout/PageBanner';
import { useSEO } from '../hooks/useSEO';
import { ApiError, cmsApi } from '../services/cmsApi';
import { CmsNewsArticle } from '../types/cms';
import { formatDisplayDate, splitParagraphs } from '../utils/formatting';
import {
  buildArticleWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export function NewsArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<CmsNewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setErrorMessage('Article not found.');
      return;
    }
    let active = true;
    setLoading(true);
    cmsApi
      .getPublicArticle(slug)
      .then((res) => {
        if (active) {
          setArticle(res.article);
          setErrorMessage(null);
        }
      })
      .catch((err) => {
        if (active) {
          setArticle(null);
          setErrorMessage(
            err instanceof ApiError
              ? err.message
              : 'This article could not be loaded.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useSEO({
    title: article ? article.title : 'News Article',
    description: article
      ? article.summary
      : 'Read published news and announcements from Beccan School in Dodowa, Ghana.',
    path: article ? `/news/${article.slug}` : '/news',
    image: article?.coverImageUrl || '/media/hero/hero-celebration-2023.jpg',
    type: 'article',
    publishedTime: article?.publishedAt ?? undefined,
    modifiedTime: article?.updatedAt ?? undefined,
    author: 'Beccan School',
    section: article?.category,
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'News & Events', url: '/news' },
      { name: article?.title || 'Article', url: article ? `/news/${article.slug}` : '/news' },
    ],
  });

  if (loading) {
    return (
      <section className="py-20 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl space-y-4">
          <div className="h-8 w-48 bg-[#E8E0F0] animate-pulse" />
          <div className="h-12 w-full bg-[#E8E0F0] animate-pulse" />
          <div className="h-64 w-full bg-[#E8E0F0] animate-pulse" />
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="py-20 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl space-y-5">
          <p className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
            Article Unavailable
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#30203F]">
            This news article could not be found.
          </h1>
          <p className="text-base text-[#4A4052]">
            {errorMessage ||
              'It may have been archived, unpublished, or the address may be incorrect.'}
          </p>
          <Link
            to="/news"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#54247F] text-[#FFFFFF] text-sm font-medium hover:bg-[#6B3AA0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News & Events</span>
          </Link>
        </div>
      </section>
    );
  }

  const paragraphs = splitParagraphs(article.content);

  return (
    <div>
      <PageBanner
        kicker={`${article.category} · ${formatDisplayDate(article.publishedAt || article.updatedAt)}`}
        title={article.title}
        subtitle={article.summary}
        currentPageLabel="Article"
      />

      <article className="py-14 sm:py-18 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {article.coverImageUrl && (
              <div className="mb-8 border border-[#E8E0F0] bg-[#FFFFFF] overflow-hidden">
                <img
                  src={article.coverImageUrl}
                  alt={article.title}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A7082] pb-6 mb-8 border-b border-[#E8E0F0]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Published{' '}
                {formatDisplayDate(article.publishedAt || article.updatedAt)}
              </span>
            </div>

            <div className="space-y-5 text-base sm:text-[1.0625rem] text-[#4A4052] leading-[1.8]">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-[#30203F]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#E8E0F0] flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/news"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#30203F] hover:text-[#54247F] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all News & Events</span>
              </Link>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    buildArticleWhatsAppMessage(article.title),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#168C83] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1DB5A9] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Message us on WhatsApp</span>
                </a>
                <Link
                  to="/admissions"
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 bg-[#54247F] text-[#FFFFFF] text-sm font-medium hover:bg-[#6B3AA0] transition-colors"
                >
                  Admission Enquiries
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}