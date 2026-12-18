import { Clock, ShieldCheck, CalendarDays } from 'lucide-react';
import Reveal from '@/components/Reveal';

const TRUST_POINTS = [
  {
    icon: Clock,
    title: 'Zaman Tasarrufu',
    description: 'Trafiği, bekleme sıralarını ve kuaför yolunu ortadan kaldırın.',
  },
  {
    icon: ShieldCheck,
    title: 'Kişiye Özel Hijyen Standartları',
    description: 'Her misafir için sterilize ekipman ve tek kullanımlık örtüler.',
  },
  {
    icon: CalendarDays,
    title: 'Esnek Randevu Saatleri',
    description: 'Hafta içi ve hafta sonu, size en uygun saatte hizmetiniz hazır.',
  },
];

const PORTRAIT_IMAGE =
  'https://images.pexels.com/photos/3998414/pexels-photo-3998414.jpeg?auto=compress&cs=tinysrgb&w=1000';

export default function About() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <img
                src={PORTRAIT_IMAGE}
                alt="Abdulkadir Dursun — el işçiliği ve özenli bakım"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border border-brass/30 md:-bottom-4 md:-right-4" />
              <p className="absolute bottom-5 left-5 text-[11px] tracking-[0.3em] text-stone-light/75">
                EL İŞÇİLİĞİ · ÖZENLİ BAKIM
              </p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-brass" />
                <span className="text-[11px] font-medium tracking-[0.35em] text-brass">
                  HAKKINDA
                </span>
              </div>
              <h2 className="font-serif text-3xl leading-tight text-stone-light md:text-5xl">
                Neden Mobil Berber?
              </h2>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-stone-light/60 md:text-base">
                Abdulkadir Dursun, yılların getirdiği kesim ve bakım tecrübesini bir salonun
                sınırlarından çıkarıp size taşıyor. Yoğun bir iş gününün ortasında, özel bir gün
                öncesinde ya da sadece hafta sonunun konforunda — profesyonel bakım, sizin
                belirlediğiniz saatte ve sizin mekânınızda.
              </p>
            </Reveal>

            <div className="mt-10 space-y-0 border-t border-stone-light/10">
              {TRUST_POINTS.map((point, i) => {
                const Icon = point.icon;
                return (
                  <Reveal key={point.title} delay={i * 100}>
                    <div className="flex items-start gap-5 border-b border-stone-light/10 py-6">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded border border-brass/40 text-brass">
                        <Icon size={17} strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold text-stone-light">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-stone-light/50">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
