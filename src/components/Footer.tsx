import { Phone } from 'lucide-react';
import { CONTACT } from '@/config';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-stone-light/10 bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-serif text-lg tracking-[0.18em] text-stone-light">
              ABDULKADIR DURSUN
            </p>
            <p className="mt-1.5 text-[10px] font-medium tracking-[0.42em] text-brass">
              MOBİL BERBERLİK HİZMETİ
            </p>
            <p className="mt-4 flex items-center gap-2 text-[13px] text-stone-light/50">
              Şişli & Çevre İlçeler, İstanbul
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-2.5 text-[13px] text-stone-light/70 transition-colors hover:text-brass"
            >
              <Phone size={14} />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[13px] text-stone-light/70 transition-colors hover:text-brass"
            >
              <WhatsAppIcon size={14} className="text-[#25D366]" />
              WhatsApp'tan Yazın
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-stone-light/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[12px] text-stone-light/35">© 2026 Abdulkadir Dursun</p>
          <p className="text-[12px] tracking-wide text-stone-light/35">
            Berberiniz kapınızda — her randevuda.
          </p>
        </div>
      </div>
    </footer>
  );
}
