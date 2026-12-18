import { MapPin } from 'lucide-react';
import Reveal from '@/components/Reveal';

const HUB = 'Şişli';
const DISTRICTS = [
  'Nişantaşı',
  'Mecidiyeköy',
  'Bomonti',
  'Fulya',
  'Beşiktaş',
  'Levent',
  'Kağıthane',
  'Beyoğlu',
  'Gayrettepe',
];

export default function Areas() {
  return (
    <section id="bolgeler" className="bg-stone-bg py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mb-14 md:mb-20">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-brass" />
              <span className="text-[11px] font-medium tracking-[0.35em] text-brass">
                HİZMET BÖLGELERİ
              </span>
            </div>
            <h2 className="max-w-xl font-serif text-3xl leading-tight text-ink md:text-5xl">
              Şişli Merkezli,
              <br />
              İstanbul'un Kalbinde
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-lg">
              <div className="flex h-full min-h-[280px] flex-col justify-between rounded border border-ink/10 bg-white p-7 md:p-9">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-semibold tracking-[0.3em] text-brass">
                    MERKEZ
                  </span>
                  <MapPin size={18} className="text-brass" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-serif text-4xl text-ink md:text-5xl">{HUB}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/55">
                    Ana hizmet bölgesimiz. Şişli merkezinde randevulara her gün öncelikli
                    yerleştiriyoruz.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-lg border border-brass/30" />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="mb-5 text-sm font-medium text-ink/70">
                Ayrıca şu ilçelere hizmet veriyoruz:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {DISTRICTS.map((d) => (
                  <span
                    key={d}
                    className="rounded border border-ink/12 bg-white px-4 py-2.5 text-[13px] font-medium text-ink/75 transition-all duration-200 hover:border-brass hover:text-ink"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <p className="mt-7 text-[13px] leading-relaxed text-ink/45">
                Listede görmediğiniz bir bölge için bize sorun — uygunluk durumuna göre randevu
                oluşturabiliriz.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
