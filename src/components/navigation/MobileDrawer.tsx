import { Mail, Phone, X } from 'lucide-react';
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { schoolRepository } from '../../services/schoolRepository';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../../utils/whatsapp';
import { SchoolWordmark } from '../common/SchoolWordmark';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const mobileNavLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News & Events' },
  { to: '/contact', label: 'Contact Us' },
];

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const profile = schoolRepository.getProfile();
  const whatsappHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div
        className="fixed inset-0 bg-[#2A1242]/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav className="relative ml-auto flex h-full w-full max-w-sm flex-col bg-[#FFFFFF] border-l border-[#E8E0F0] shadow-xl overflow-y-auto">
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#E8E0F0]">
          <SchoolWordmark variant="purple" size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#54247F] hover:bg-[#FAF9FC] transition-colors cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 px-6 py-6 flex flex-col gap-1">
          {mobileNavLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `min-h-[44px] flex items-center justify-between px-3 py-2.5 text-base font-medium border-b border-[#E8E0F0]/70 transition-colors ${
                  isActive
                    ? 'text-[#54247F] bg-[#FAF9FC] font-semibold'
                    : 'text-[#4A4052] hover:text-[#54247F] hover:bg-[#F3F0F6]/60'
                }`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="p-6 bg-[#30203F] text-[#FAF9FC] space-y-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#E9B83F]">
            {profile.motto}
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#168C83] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1DB5A9] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp ({profile.contact.whatsappDisplay})</span>
          </a>
          <div className="space-y-1.5 text-sm text-[#C8C0D0]">
            <a
              href={profile.contact.telephoneHref}
              className="min-h-[40px] flex items-center gap-2.5 text-[#FAF9FC] hover:text-[#E9B83F] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E9B83F] shrink-0" />
              <span>{profile.contact.telephoneDisplay}</span>
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="min-h-[40px] flex items-center gap-2.5 text-[#FAF9FC] hover:text-[#E9B83F] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#E9B83F] shrink-0" />
              <span>{profile.contact.email}</span>
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}