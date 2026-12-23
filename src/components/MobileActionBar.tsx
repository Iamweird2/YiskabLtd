import { ClipboardList, MessageCircle, Phone } from 'lucide-react';
import { useEnquiryList } from '../context/EnquiryListContext';
import { SITE_CONFIG } from '../data/siteConfig';

interface MobileActionBarProps {
  onOpenContact: () => void;
}

export function MobileActionBar({ onOpenContact }: MobileActionBarProps) {
  const { items } = useEnquiryList();

  return (
    <div
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 h-12 bg-navy-950 border-t border-white/15 grid grid-cols-3 text-white"
    >
      <a
        href={SITE_CONFIG.phoneHref}
        className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-100 hover:bg-white/10 active:bg-white/15 transition-colors border-r border-white/10"
      >
        <Phone className="w-3.5 h-3.5" />
        <span>Call</span>
      </a>
      <a
        href={SITE_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-100 hover:bg-white/10 active:bg-white/15 transition-colors border-r border-white/10"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={onOpenContact}
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-brand-red hover:bg-brand-red-dark active:bg-brand-red-dark transition-colors"
      >
        <ClipboardList className="w-3.5 h-3.5" />
        <span>{items.length > 0 ? `Enquiry (${items.length})` : 'Enquire'}</span>
      </button>
    </div>
  );
}
