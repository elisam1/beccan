import {
  ArrowRight,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PriorityLabel } from '../components/common/PriorityLabel';
import { FacilityCard } from '../components/cards/FacilityCard';
import { NewsCard } from '../components/cards/NewsCard';
import { SectionHeading } from '../components/common/SectionHeading';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { Hero } from '../components/layout/Hero';
import { useSEO } from '../hooks/useSEO';
import { cmsApi } from '../services/cmsApi';
import { schoolRepository } from '../services/schoolRepository';
import { CmsAnnouncement, CmsEvent, CmsNewsArticle } from '../types/cms';
import { formatDisplayDate, formatTimeRange } from '../utils/formatting';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { generateSchoolStructuredData } from '../utils/seo';

export function HomePage() {
  useSEO({
    title: 'Beccan School — Quality Education in Dodowa, Ghana',
    description:
      'Beccan School provides quality pre-primary, primary, and junior high education in Dodowa, Ghana. Preparing confident, ethical, and curious young learners through structured academics and character formation.',
    path: '/',
    image: '/media/hero/hero-campus-morning.jpg',
    type: 'website',
    additionalStructuredData: [generateSchoolStructuredData()],
  });

  const profile = schoolRepository.getProfile();
  const facilities = schoolRepository.getFacilities().slice(0, 2);

  const [announcements, setAnnouncements] = useState<CmsAnnouncement[]>([]);
  const [latestNews, setLatestNews] = useState<CmsNewsArticle[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<CmsEvent[]>([]);
  const [loadingUpdates, setLoadingUpdates] = useState(true);

  const generalWhatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);
  const admissionsWhatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.admissions);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      cmsApi.listPublicAnnouncements(),
      cmsApi.listPublicNews(),
      cmsApi.listPublicEvents(),
    ]).then(([annRes, newsRes, evtRes]) => {
      if (!active) return;
      if (annRes.status === 'fulfilled') {
        setAnnouncements(annRes.value.items.slice(0, 3));
      }
      if (newsRes.status === 'fulfilled') {
        setLatestNews(newsRes.value.items.slice(0, 2));
      }
      if (evtRes.status === 'fulfilled') {
        setUpcomingEvents(evtRes.value.upcoming.slice(0, 3));
      }
      setLoadingUpdates(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* HERO - Video background with fallback image */}
      <Hero
        videoUrl="/media/hero/hero-campus-event.mp4"
        videoPoster="/media/hero/hero-campus-morning.jpg"
        imageUrl="/media/hero/hero-campus-morning.jpg"
        imageAlt="Beccan School campus in Dodowa at sunrise"
        kicker="Dodowa · Shai-Osudoku District · Greater Accra"
        headline={profile.welcomeHeadline}
        subheadline={`${profile.motto} — Preparing confident, ethical, and curious young learners through structured academics and character formation.`}
        primaryCta={{
          label: 'Apply for Admission',
          href: '/admissions',
          icon: <ArrowRight className="w-4 h-4" />,
        }}
        secondaryCta={{
          label: 'Chat on WhatsApp',
          href: generalWhatsappUrl,
          icon: <WhatsAppIcon className="w-4 h-4 shrink-0" />,
          external: true,
        }}
        tertiaryCta={{
          label: 'Discover Beccan School',
          href: '/about',
        }}
        overlayOpacity={0.65}
        minHeight="min-h-[75vh] sm:min-h-[90vh]"
      />

      {/* Operational Ribbon */}
      <section
        aria-label="Key school information"
        className="bg-[#F3F0F6] border-b border-[#E8E0F0]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
                School Motto
              </dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-[#30203F]">
                {profile.motto}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
                Campus Location
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#30203F]">
                Dodowa, Greater Accra Region
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
                WhatsApp & Admissions Desk
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#30203F] tabular-nums">
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#168C83] hover:text-[#1DB5A9] underline underline-offset-4"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{profile.contact.whatsappDisplay}</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
                Official Email
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#30203F]">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="hover:text-[#30203F] underline underline-offset-4 decoration-[#D4C8E0]"
                >
                  {profile.contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Introduction & Core Ethos */}
      <section className="py-16 sm:py-22 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Welcome to Beccan School"
                title="A supportive community grounded in values and curiosity."
              />
              <div className="mt-6 pt-6 border-t border-[#E8E0F0] space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium">
                  Dodowa Learning Community
                </p>
                <p className="text-sm text-[#7A7082] leading-relaxed">
                  {profile.registryClassification}.
                </p>
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#168C83] hover:text-[#1DB5A9] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Speak with our school office on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-[1.0625rem] text-[#4A4052] leading-[1.75]">
              {profile.welcomeParagraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-[#30203F]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#30203F] hover:text-[#54247F] transition-colors"
                >
                  <span>Read our Anthem, Values & School Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-22 bg-[#30203F] text-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Guiding Purpose"
            title="Vision & Mission"
            subtitle="Guiding principles uniting academic standards, integrity, and community partnership."
            theme="dark"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-7 sm:p-9 bg-[#40284F] border border-[#553866]">
              <p className="text-xs uppercase tracking-[0.18em] text-[#E9B83F] font-medium mb-3">
                01 · Our Vision
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF9FC] mb-4">
                Ethical, creative, and globally conscious leaders.
              </h3>
              <p className="text-sm sm:text-base text-[#C8C0D0] leading-relaxed">
                {profile.vision}
              </p>
            </div>

            <div className="p-7 sm:p-9 bg-[#40284F] border border-[#553866]">
              <p className="text-xs uppercase tracking-[0.18em] text-[#E9B83F] font-medium mb-3">
                02 · Our Mission
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF9FC] mb-4">
                Knowledge, integrity, and critical thinking.
              </h3>
              <p className="text-sm sm:text-base text-[#C8C0D0] leading-relaxed">
                {profile.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Highlights */}
      <section className="py-16 sm:py-22 bg-[#FFFFFF] border-b border-[#E8E0F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Academic Direction"
              title="Balanced learning for the whole child."
              subtitle="A structured basic education programme uniting core sciences, arts, technology awareness, and personal discipline."
            />
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#30203F] hover:text-[#54247F] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Academics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 bg-[#FAF9FC] border border-[#E8E0F0]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium mb-2">
                01 · Core Foundations
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#30203F]">
                Science, Arts & Inquiry
              </h3>
              <p className="mt-3 text-sm text-[#4A4052] leading-relaxed">
                Balancing core academic instruction across sciences and arts with
                structured critical thinking and practical classroom application.
              </p>
            </div>

            <div className="p-6 sm:p-7 bg-[#FAF9FC] border border-[#E8E0F0]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium mb-2">
                02 · Modern Readiness
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#30203F]">
                Technology & Character
              </h3>
              <p className="mt-3 text-sm text-[#4A4052] leading-relaxed">
                Integrating modern technology awareness alongside enduring
                discipline, personal integrity, and strong work ethic.
              </p>
            </div>

            <div className="p-6 sm:p-7 bg-[#FAF9FC] border border-[#E8E0F0]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#54247F] font-medium mb-2">
                03 · Whole-Child Care
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#30203F]">
                Co-Curricular Growth
              </h3>
              <p className="mt-3 text-sm text-[#4A4052] leading-relaxed">
                Nurturing intellectual, social, and physical well-being through
                educator guidance, parent partnership, and outdoor play.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Life & Sports - Photography Led */}
      <section className="py-16 sm:py-22 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Student Life & Activities"
            title="Where learning meets laughter, teamwork, and discovery."
            subtitle="Authentic moments from our classrooms, sports fields, and school celebrations."
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Student Life - Two featured images */}
            <div className="lg:col-span-12 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="aspect-[4/3] bg-[#F3F0F6] rounded-lg overflow-hidden relative group">
                  <img
                    src="/media/gallery/student-life/student-life-01.jpg"
                    alt="Students in classroom at Beccan School"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1242]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#E9B83F] font-medium mb-1">
                        Classroom Learning
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#FFFFFF]">
                        Engaged minds, bright futures
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="aspect-[4/3] bg-[#F3F0F6] rounded-lg overflow-hidden relative group">
                  <img
                    src="/media/gallery/events/event-celebration-01.jpg"
                    alt="School celebration at Beccan School"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1242]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#E9B83F] font-medium mb-1">
                        Celebrations
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#FFFFFF]">
                        Moments that bring us together
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3">
              <Link
                to="/gallery"
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#54247F] text-[#FFFFFF] text-sm font-semibold hover:bg-[#6B3AA0] transition-colors"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/facilities"
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 border border-[#D4C8E0] text-[#30203F] text-sm font-medium hover:border-[#54247F] hover:text-[#54247F] transition-colors"
              >
                <span>Explore Facilities</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Gallery Preview */}
      <section className="py-16 sm:py-22 bg-[#FAF9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Campus & Facilities"
              title="Inside our Dodowa campus."
              subtitle="Explore our learning buildings, enclosed compound, and outdoor courtyard recreation space."
            />
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/facilities"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#30203F] hover:text-[#54247F] transition-colors whitespace-nowrap"
              >
                <span>All Facilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#30203F] hover:text-[#54247F] transition-colors whitespace-nowrap"
              >
                <span>View Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      {/* Live News & Upcoming Events */}
      <section className="py-16 sm:py-22 bg-[#F3F0F6] border-y border-[#E8E0F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <SectionHeading
                kicker="News & Events"
                title="School news & upcoming events."
                subtitle="Latest stories, announcements, and key term dates at Beccan School."
              />
              <Link
                to="/news"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#30203F] hover:text-[#54247F] transition-colors whitespace-nowrap shrink-0"
              >
                <span>All News & Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loadingUpdates ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-52 bg-[#FFFFFF] border border-[#E8E0F0] animate-pulse"
                  />
                ))}
              </div>
            ) : latestNews.length === 0 ? (
              <div className="p-8 bg-[#FFFFFF] border border-[#E8E0F0] text-center">
                <p className="font-serif text-2xl font-semibold text-[#30203F]">
                  No news articles published yet
                </p>
                <p className="mt-2 text-sm text-[#7A7082]">
                  Official school updates and announcements will appear here as
                  they are shared by administration.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {latestNews.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>

          {upcomingEvents.length > 0 && (
            <div className="pt-8 border-t border-[#D4C8E0]">
              <h3 className="font-serif text-2xl font-semibold text-[#30203F] mb-6">
                Upcoming School Events
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {upcomingEvents.map((ev) => (
                  <article
                    key={ev.id}
                    className="bg-[#FFFFFF] border border-[#E8E0F0] p-6 space-y-2.5"
                  >
                    <p className="text-xs uppercase tracking-[0.14em] text-[#54247F] font-medium tabular-nums inline-flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5" />
                      <span>{formatDisplayDate(ev.eventDate)}</span>
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-[#30203F]">
                      {ev.title}
                    </h4>
                    <p className="text-sm text-[#4A4052] line-clamp-2">
                      {ev.description}
                    </p>
                    <p className="text-xs text-[#7A7082] pt-2 border-t border-[#E8E0F0] tabular-nums">
                      {formatTimeRange(ev.startTime, ev.endTime)} · {ev.venue}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Admissions CTA & Contact Summary */}
      <section className="py-16 sm:py-22 bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 bg-[#30203F] text-[#FAF9FC]">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#E9B83F] font-medium">
                Admissions & Campus Visits
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                Considering Beccan School for your child?
              </h2>
              <p className="text-sm sm:text-base text-[#C8C0D0] leading-relaxed max-w-xl">
                Complete our admission form to send your child's application
                directly on WhatsApp, or message our Dodowa office to schedule a
                campus visit.
              </p>
              <div className="pt-2 flex flex-wrap gap-3.5">
                <Link
                  to="/admissions"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#E9B83F] text-[#2A1242] text-sm font-semibold hover:bg-[#EFC65A] transition-colors"
                >
                  <span>Start Admission Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={admissionsWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 bg-[#168C83] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1DB5A9] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 border border-[#553866] text-[#FAF9FC] text-sm font-medium hover:border-[#E9B83F] transition-colors"
                >
                  <span>Contact School Office</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 pt-6 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#254375] space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E9B83F] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#FAF9FC]">
                    {profile.contact.campusLabel}
                  </p>
                  <p className="text-[#9A90A8] text-xs mt-0.5">
                    {profile.contact.district} · {profile.contact.region}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <WhatsAppIcon className="w-5 h-5 text-[#1DB5A9] shrink-0" />
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF9FC] hover:text-[#1DB5A9] transition-colors font-medium"
                >
                  WhatsApp: {profile.contact.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <Phone className="w-5 h-5 text-[#E9B83F] shrink-0" />
                <a
                  href={profile.contact.telephoneHref}
                  className="text-[#FAF9FC] hover:text-[#E9B83F] transition-colors font-medium"
                >
                  {profile.contact.telephoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#E9B83F] shrink-0" />
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="text-[#FAF9FC] hover:text-[#E9B83F] transition-colors font-medium"
                >
                  {profile.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}