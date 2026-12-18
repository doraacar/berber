import Reveal from '@/components/Reveal';

const STEPS = [
  {
    number: '01',
    title: 'İletişime Geçin',
    description: 'WhatsApp veya telefon üzerinden tarih ve konum paylaşın.',
  },
  {
    number: '02',
    title: 'Hazırlık & Hijyen',
    description:
      'Sterilize ekipmanlar ve tek kullanımlık örtülerle adresinize gelelim.',
  },
  {
    number: '03',
    title: 'Konforlu Bakım',
    description:
      'Zaman kaybetmeden, bulunduğunuz yerde profesyonel bakım alın.',
  },
];

const STEPS_IMAGE =
  'https://images.pexels.com/photos/7697712/pexels-photo-7697712.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function HowItWorks() {
  return (
    <section id="nasil-calisir" className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mb-14 md:mb-20">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-brass" />
              <span className="text-[11px] font-medium tracking-[0.35em] text-brass">
                SÜREÇ
              </span>
            </div>
            <h2 className="font-serif text-3xl leading-tight text-stone-light md:text-5xl">
              Nasıl Çalışır?
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          <span className="absolute left-1/2 top-0 hidden h-px w-[68%] -translate-x-1/2 bg-brass/20 lg:block" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 120}>
                <div className="relative lg:pt-10">
                  <span className="absolute left-1/2 top-0 hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass lg:block" />
                  <div className="flex items-baseline gap-4 lg:flex-col lg:items-start">
                    <span className="font-serif text-4xl text-brass/45 md:text-5xl">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-semibold text-stone-light md:mt-4 md:text-xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-light/55 lg:mt-4">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={200}>
          <div className="mt-16 md:mt-24">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={STEPS_IMAGE}
                alt="Sterilize berber ekipmanları"
                loading="lazy"
                className="h-48 w-full object-cover md:h-64"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/20" />
              <div className="absolute inset-0 flex items-center px-6 md:px-12">
                <div>
                  <p className="font-serif text-xl leading-snug text-stone-light md:text-3xl">
                    Hijyen her randevunun başlangıç noktasıdır.
                  </p>
                  <p className="mt-2 text-xs tracking-[0.2em] text-stone-light/60 md:text-sm">
                    STERİLİZASYON · TEK KULLANIMLIK ÖRTÜLER
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
