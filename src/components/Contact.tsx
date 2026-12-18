import { Phone, MapPin } from 'lucide-react';
import { CONTACT } from '@/config';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import Reveal from '@/components/Reveal';

export default function Contact() {
  return (
    <section id="iletisim" className="bg-stone-bg py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-brass" />
            <span className="text-[11px] font-medium tracking-[0.35em] text-brass">İLETİŞİM</span>
            <span className="h-px w-10 bg-brass" />
          </div>
          <h2 className="font-serif text-3xl leading-tight text-ink md:text-5xl">
            Randevunuzu Bugün Planlayalım
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink/55 md:text-base">
            Tarih ve konumunuzu paylaşın — gerisini biz hallederiz. Genellikle dakikalar içinde
            dönüş yapıyoruz.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CONTACT.whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded bg-[#25D366] px-7 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:brightness-110 hover:shadow-lg hover:shadow-[#25D366]/25 sm:w-auto"
            >
              <WhatsAppIcon size={18} />
              WhatsApp'tan Yazın
            </a>
            <a
              href={CONTACT.phoneHref}
              className="flex w-full items-center justify-center gap-2.5 rounded bg-ink px-7 py-4 text-sm font-semibold tracking-wide text-stone-light transition-all duration-200 hover:bg-[#1c1c1c] sm:w-auto"
            >
              <Phone size={16} />
              {CONTACT.phoneDisplay}
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-2 text-[13px] text-ink/45">
            <MapPin size={14} className="text-brass" />
            <span>Şişli & Çevre İlçeler, İstanbul</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
