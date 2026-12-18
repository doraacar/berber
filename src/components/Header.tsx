import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT } from '@/config';

const NAV_LINKS = [
  { label: 'Hizmetler', href: '#hizmetler' },
  { label: 'Nasıl Çalışır', href: '#nasil-calisir' },
  { label: 'Bölgeler', href: '#bolgeler' },
  { label: 'İletişim', href: '#iletisim' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? 'border-brass/20 bg-ink/95 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#" className="group flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="font-serif text-base tracking-[0.18em] text-stone-light md:text-lg">
            ABDULKADIR DURSUN
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.42em] text-brass md:text-[10px]">
            MOBİL BERBER
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-stone-light/80 transition-colors duration-200 hover:text-brass"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT.whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-brass px-5 py-2.5 text-[13px] font-semibold tracking-wide text-brass transition-all duration-200 hover:bg-brass hover:text-ink"
          >
            Randevu Al
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded text-stone-light transition-colors hover:text-brass md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-brass/10 bg-ink transition-[max-height] duration-300 ease-out md:hidden ${
          open ? 'max-h-96' : 'max-h-0 border-t-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-3 text-sm font-medium tracking-wide text-stone-light/85 transition-colors hover:text-brass"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT.whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 rounded border border-brass px-5 py-3 text-center text-sm font-semibold tracking-wide text-brass transition-colors hover:bg-brass hover:text-ink"
          >
            Randevu Al
          </a>
        </nav>
      </div>
    </header>
  );
}
