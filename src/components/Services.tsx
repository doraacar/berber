import { Scissors, Sparkles, Combine, Crown, Users, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '@/config';
import Reveal from '@/components/Reveal';

const SERVICES = [
  {
    icon: Scissors,
    title: 'Saç Kesimi & Şekillendirme',
    description:
      'Yüz hatlarınıza ve yaşam tarzınıza uygun, klasikten moderne kesim ve şekillendirme.',
    image:
      'https://images.pexels.com/photos/4625626/pexels-photo-4625626.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Sparkles,
    title: 'Sakal Tasarımı & Bakım',
    description:
      'Sakalınıza form veren kontur, tıraş ve nemlendirme bakımıyla özenli bir görünüm.',
    image:
      'https://images.pexels.com/photos/41122205/pexels-photo-41122205.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Combine,
    title: 'Saç + Sakal Kombo',
    description:
      'Tek randevuda saç kesimi ve sakal bakımı; baştan aşağı eksiksiz bir tazeleme.',
    image:
      'https://images.pexels.com/photos/5853394/pexels-photo-5853394.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Crown,
    title: 'Özel Gün & Damat Hazırlığı',
    description:
      'Düğün, nişan ve davetler öncesi gün boyu hizmet; özel gününüzde kusursuz görünüm.',
    image:
      'https://images.pexels.com/photos/17553848/pexels-photo-17553848.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Users,
    title: 'Evde / Ofiste Grup Randevusu',
    description:
      'Arkadaş grubu, aile veya ofis ekibiniz için aynı anda sıralı bakım randevuları.',
    image:
      'https://images.pexels.com/photos/19664865/pexels-photo-19664865.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="bg-stone-bg py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mb-14 md:mb-20">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-brass" />
              <span className="text-[11px] font-medium tracking-[0.35em] text-brass">
                HİZMETLER
              </span>
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-lg font-serif text-3xl leading-tight text-ink md:text-5xl">
                Kişisel Bakımın
                <br />
                Her Detayı
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-ink/55">
                Fiyat ve uygunluk bilgisi için bize yazın — size en uygun randevuyu birlikte
                planlayalım.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={(i % 3) * 90}
                className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded border border-ink/10 bg-white transition-all duration-300 hover:border-brass/50 hover:shadow-[0_8px_32px_-12px_rgba(18,18,18,0.15)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded border border-brass/40 text-brass">
                        <Icon size={18} strokeWidth={1.5} />
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-ink/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass"
                      />
                    </div>
                    <h3 className="font-serif text-lg leading-snug text-ink md:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink/55">
                      {service.description}
                    </p>
                    <a
                      href={CONTACT.whatsappUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex w-fit items-center border-b border-brass/50 pb-0.5 text-[12px] font-semibold tracking-wide text-ink transition-colors duration-200 hover:text-brass"
                    >
                      Bilgi İçin Yazın
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={180}>
            <a
              href={CONTACT.whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full min-h-[240px] flex-col justify-between rounded bg-ink p-6 transition-all duration-300 hover:bg-[#1c1c1c] sm:min-h-0"
            >
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded border border-brass/40 text-brass">
                  <WhatsAppGlyph />
                </div>
                <h3 className="font-serif text-lg leading-snug text-stone-light md:text-xl">
                  Özel Bir İsteğiniz mi Var?
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-light/55">
                  Listede olmayan bir hizmet veya farklı bir talep için bize yazın, birlikte
                  değerlendirelim.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 border-b border-brass/50 pb-0.5 text-[12px] font-semibold tracking-wide text-brass transition-colors duration-200 group-hover:border-brass">
                WhatsApp'tan Yazın
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WhatsAppGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
