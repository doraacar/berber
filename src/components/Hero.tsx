import { Phone } from 'lucide-react';
import { CONTACT } from '@/config';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const HERO_IMAGE =
  'https://images.pexels.com/photos/9992819/pexels-photo-9992819.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center bg-ink">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 md:gap-16 md:px-8 md:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-1 lg:order-1">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-brass" />
            <span className="text-[11px] font-medium tracking-[0.35em] text-brass">
              ŞİŞLİ · İSTANBUL
            </span>
          </div>

          <h1 className="font-serif text-[2.75rem] leading-[1.08] tracking-tight text-stone-light md:text-6xl lg:text-[4.25rem]">
            Berberiniz
            <br />
            Kapınızda.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-stone-light/65 md:text-lg">
            Şişli ve çevre ilçelerde evinizin veya ofisinizin konforunda, kişiye özel saç ve sakal
            bakımı.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={CONTACT.whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2.5 rounded bg-brass px-7 py-4 text-sm font-semibold tracking-wide text-ink transition-all duration-200 hover:bg-[#c9a86c] hover:shadow-lg hover:shadow-brass/20"
            >
              <WhatsAppIcon size={18} className="text-ink" />
              WhatsApp'tan Randevu Al
            </a>
            <a
              href={CONTACT.phoneHref}
              className="flex items-center justify-center gap-2.5 rounded border border-stone-light/25 px-7 py-4 text-sm font-semibold tracking-wide text-stone-light transition-all duration-200 hover:border-brass hover:text-brass"
            >
              <Phone size={17} />
              Hemen Ara
            </a>
          </div>

          <p className="mt-8 text-xs tracking-wide text-stone-light/40">
            Hafta içi ve hafta sonu esnek randevu saatleri
          </p>
        </div>

        <div className="relative order-2 mt-10 lg:order-2 lg:mt-0">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={HERO_IMAGE}
              alt="Abdulkadir Dursun — mobil berber hizmeti"
              loading="eager"
              className="aspect-[4/5] w-full object-cover md:aspect-[3/3.4]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between md:bottom-7 md:left-7 md:right-7">
              <div>
                <p className="font-serif text-xl text-stone-light md:text-2xl">
                  Kişiye Özel Bakım
                </p>
                <p className="mt-1 text-[11px] tracking-[0.25em] text-stone-light/70">
                  EVDE · OFİSTE · HER YERDE
                </p>
              </div>
              <span className="hidden h-12 w-px bg-brass/60 sm:block" />
            </div>
          </div>
          <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border border-brass/30 md:-bottom-4 md:-right-4" />
        </div>
      </div>
    </section>
  );
}
