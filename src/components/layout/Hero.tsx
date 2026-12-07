import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface HeroProps {
  /** Video URL for background (WebM preferred, MP4 fallback) */
  videoUrl?: string;
  /** Poster image for video */
  videoPoster?: string;
  /** Fallback/static hero image */
  imageUrl?: string;
  /** Image alt text */
  imageAlt?: string;
  /** Headline text */
  headline: string;
  /** Sub-headline / description */
  subheadline?: string;
  /** Kicker text above headline */
  kicker?: string;
  /** Primary CTA */
  primaryCta?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
  };
  /** Secondary CTA */
  secondaryCta?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
    external?: boolean;
  };
  /** Tertiary CTA */
  tertiaryCta?: {
    label: string;
    href: string;
  };
  /** Overlay opacity (0-1) */
  overlayOpacity?: number;
  /** Minimum height */
  minHeight?: string;
}

export function Hero({
  videoUrl,
  videoPoster,
  imageUrl,
  imageAlt = 'Beccan School campus',
  headline,
  subheadline,
  kicker,
  primaryCta,
  secondaryCta,
  tertiaryCta,
  overlayOpacity = 0.6,
  minHeight = 'min-h-[70vh] sm:min-h-[85vh]',
}: HeroProps) {
  const generalWhatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);
  const admissionsWhatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.admissions);

  const defaultPrimaryCta = primaryCta || {
    label: 'Apply for Admission',
    href: '/admissions',
    icon: <ArrowRight className="w-4 h-4" />,
  };

  const defaultSecondaryCta = secondaryCta || {
    label: 'Chat on WhatsApp',
    href: generalWhatsappUrl,
    icon: <WhatsAppIcon className="w-4 h-4 shrink-0" />,
    external: true,
  };

  const defaultTertiaryCta = tertiaryCta || {
    label: 'Discover Beccan School',
    href: '/about',
  };

  return (
    <section
      className={`relative overflow-hidden bg-[#2A1242] ${minHeight}`}
      aria-labelledby="hero-heading"
    >
      {/* Video Background */}
      {videoUrl && (
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={videoPoster}
            className="w-full h-full object-cover"
            aria-hidden="true"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
          {/* Gradient overlay for text readability */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, rgba(48, 32, 63, ${overlayOpacity + 0.1}) 0%, rgba(84, 36, 127, ${overlayOpacity}) 50%, rgba(48, 32, 63, ${overlayOpacity + 0.1}) 100%)`,
            }}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Static Image Background (fallback or when no video) */}
      {!videoUrl && imageUrl && (
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={imageUrl}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, rgba(48, 32, 63, ${overlayOpacity + 0.1}) 0%, rgba(84, 36, 127, ${overlayOpacity}) 50%, rgba(48, 32, 63, ${overlayOpacity + 0.1}) 100%)`,
            }}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="w-full lg:w-[55%]">
          {kicker && (
            <p className="text-xs uppercase tracking-[0.2em] text-[#E9B83F] font-medium mb-4">
              {kicker}
            </p>
          )}

          <h1
            id="hero-heading"
            className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#FFFFFF] mb-5"
          >
            {headline}
          </h1>

          {subheadline && (
            <p className="mt-5 text-base sm:text-lg text-[#D4DCE8] leading-relaxed max-w-xl mb-8">
              {subheadline}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to={defaultPrimaryCta.href}
              className="min-h-[48px] inline-flex items-center gap-2 px-7 py-3 bg-[#E9B83F] text-[#2A1242] text-sm font-semibold tracking-wide hover:bg-[#EFC65A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{defaultPrimaryCta.label}</span>
              {defaultPrimaryCta.icon}
            </Link>

            {defaultSecondaryCta.external ? (
              <a
                href={defaultSecondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 bg-[#168C83] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1DB5A9] transition-colors whitespace-nowrap shrink-0"
              >
                {defaultSecondaryCta.icon}
                <span>{defaultSecondaryCta.label}</span>
              </a>
            ) : (
              <Link
                to={defaultSecondaryCta.href}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 bg-[#168C83] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1DB5A9] transition-colors whitespace-nowrap shrink-0"
              >
                {defaultSecondaryCta.icon}
                <span>{defaultSecondaryCta.label}</span>
              </Link>
            )}

            <Link
              to={defaultTertiaryCta.href}
              className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 border border-[#553866] text-[#FAF9FC] text-sm font-medium hover:border-[#E9B83F] hover:text-[#E9B83F] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{defaultTertiaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden lg:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#E9B83F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}