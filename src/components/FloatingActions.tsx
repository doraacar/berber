import { Phone } from 'lucide-react';
import { CONTACT } from '@/config';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-center gap-3">
      <a
        href={CONTACT.phoneHref}
        aria-label="Hemen Ara"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2B2B2B] text-stone-light shadow-lg shadow-ink/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:shadow-xl"
      >
        <Phone size={19} fill="currentColor" strokeWidth={0} />
      </a>
      <a
        href={CONTACT.whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp'tan Randevu Al"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl"
      >
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
