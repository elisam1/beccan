import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GalleryCard } from '../components/cards/GalleryCard';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { GalleryLightbox } from '../components/gallery/GalleryLightbox';
import { PageBanner } from '../components/layout/PageBanner';
import { useSEO } from '../hooks/useSEO';
import { formatDisplayDate } from '../utils/formatting';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { galleryCategories, galleryImages, GalleryCategory } from '../data/galleryData';

export function GalleryPage() {
  useSEO({
    title: 'Gallery',
    description:
      'View campus photography, learning spaces, and school life at Beccan School in Dodowa, Ghana. Events, student life, sports, and facilities.',
    path: '/gallery',
    image: '/media/hero/hero-celebration-2023.jpg',
    type: 'website',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Gallery', url: '/gallery' },
    ],
  });

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const displayItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return galleryImages;
    }
    return galleryImages.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <PageBanner
        kicker="School Gallery"
        title="Campus photography & school life."
        subtitle="Explore our Dodowa campus buildings, courtyard, learning environments, and student activities."
        currentPageLabel="Gallery"
      />

      <section className="py-14 sm:py-18 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F0F6] border border-[#E8E0F0]"
              role="group"
              aria-label="Filter gallery by category"
            >
              {galleryCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#54247F] text-[#FFFFFF]'
                        : 'text-[#4A4052] hover:text-[#54247F] hover:bg-[#FFFFFF]/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#7A7082] tabular-nums">
              Showing {displayItems.length} photograph{displayItems.length === 1 ? '' : 's'}
            </p>
          </div>

          {displayItems.length === 0 ? (
            <div className="p-12 bg-[#FFFFFF] border border-[#E8E0F0] text-center space-y-2">
              <p className="font-serif text-2xl font-semibold text-[#30203F]">
                No photographs in {selectedCategory} yet
              </p>
              <p className="text-sm text-[#7A7082]">
                Additional school photographs added under {selectedCategory} will
                appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {displayItems.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  onSelect={() => setLightboxIndex(idx)}
                />
              ))}
            </div>
          )}

          <div className="mt-12 p-8 bg-[#FFFFFF] border border-[#E8E0F0] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
                Campus Visits
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#30203F]">
                Would you like to visit Beccan School in person?
              </h2>
              <p className="text-sm text-[#7A7082] max-w-xl">
                Chat with our Dodowa school office on WhatsApp to arrange a tour
                or ask about admissions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.campusVisit)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#168C83] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1DB5A9] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Arrange Visit on WhatsApp</span>
              </a>
              <Link
                to="/admissions"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#D4C8E0] text-[#30203F] text-sm font-medium hover:border-[#54247F] transition-colors whitespace-nowrap"
              >
                <span>Admissions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={displayItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}