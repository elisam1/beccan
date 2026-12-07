import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { schoolRepository } from '../../services/schoolRepository';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../../utils/whatsapp';
import { SchoolWordmark } from '../common/SchoolWordmark';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

const schoolLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
];

const campusLinks = [
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News & Events' },
  { to: '/contact', label: 'Contact Us' },
];

export function Footer() {
  const profile = schoolRepository.getProfile();
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <footer className="bg-[#30203F] text-[#FAF9FC] border-t border-[#3D1A5E]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-2">
              <SchoolWordmark variant="white" size="lg" />
              <p className="text-xs uppercase tracking-[0.16em] text-[#E9B83F]">
                {profile.motto}
              </p>
            </div>
            <p className="text-sm text-[#C8C0D0] leading-relaxed max-w-md">
              A private basic school in Dodowa, Shai-Osudoku District, Greater Accra
              Region, Ghana—nurturing academic excellence, discipline, and character.
            </p>
            <div className="pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#168C83] text-[#FFFFFF] text-xs sm:text-sm font-semibold hover:bg-[#1DB5A9] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.16em] text-[#E9B83F] font-semibold">
              School
            </h3>
            <ul className="space-y-2.5 text-sm">
              {schoolLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#C8C0D0] hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6">
              <div className="space-y-3">
                <h3 className="font-sans text-xs uppercase tracking-[0.16em] text-[#E9B83F] font-semibold">
                  Campus & Updates
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                  {campusLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-[#C8C0D0] hover:text-[#FFFFFF] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-[#3D1A5E] text-sm text-[#C8C0D0]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E9B83F] shrink-0 mt-0.5" />
                  <span>{profile.contact.campusLabel}</span>
                </div>
                <div className="flex items-center gap-2.5 tabular-nums">
                  <WhatsAppIcon className="w-4 h-4 text-[#1DB5A9] shrink-0" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    WhatsApp: {profile.contact.whatsappDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#E9B83F] shrink-0" />
                  <a
                    href={profile.contact.telephoneHref}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {profile.contact.telephoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E9B83F] shrink-0" />
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {profile.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#3D1A5E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9A90A8]">
          <p>
            © {currentYear} {profile.name} · {profile.contact.town},{' '}
            {profile.contact.region}, {profile.contact.country}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}