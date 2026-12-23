import { ArrowRight, ClipboardList } from 'lucide-react';
import { useEnquiryList } from '../context/EnquiryListContext';
import type { PageId } from '../data/siteConfig';

interface EnquiryFloatingBarProps {
  activePage: PageId;
  onReviewEnquiry: () => void;
}

export function EnquiryFloatingBar({
  activePage,
  onReviewEnquiry,
}: EnquiryFloatingBarProps) {
  const { items } = useEnquiryList();

  if (items.length === 0 || activePage === 'contact') return null;

  return (
    <div className="hidden md:block fixed bottom-5 right-5 z-30 animate-enter">
      <button
        type="button"
        onClick={onReviewEnquiry}
        className="inline-flex items-center gap-3 px-4 py-3 rounded-lg bg-brand-red text-white border border-brand-red-dark shadow-lg hover:bg-brand-red-dark active:scale-[0.99] transition-all text-sm font-medium whitespace-nowrap"
      >
        <ClipboardList className="w-4 h-4 text-red-100" />
        <span className="tabular-nums">
          {items.length} {items.length === 1 ? 'item' : 'items'} in enquiry list
        </span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
