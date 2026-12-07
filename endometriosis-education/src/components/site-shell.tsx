import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Mail, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export const navigation = [
  { href: '/', label: 'Главная' },
  { href: '/about', label: 'О заболевании' },
  { href: '/symptoms', label: 'Симптомы' },
  { href: '/diagnosis', label: 'Диагностика' },
  { href: '/treatment', label: 'Лечение' },
  { href: '/preparation', label: 'Подготовка к врачу' },
  { href: '/quiz', label: 'Пройти опрос', action: true },
  { href: '/sources', label: 'Источники' },
  { href: '/project', label: 'О проекте' },
  { href: '/author', label: 'Об авторе' },
  {
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSdXRFfaHUqbnMixQEx84ey-Zqj6yxZtwJuCIBcibJJuH74ijA/viewform?utm_source=chatgpt.com',
    label: 'Оценить сайт',
    external: true,
  },
];

export function PageMeta({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  useEffect(() => {
    document.title = `${title} — Эндометриоз: важно знать`;

    const meta = document.querySelector('meta[name="description"]');

    if (meta) {
      meta.setAttribute('content', description);
    } else {
      const descriptionMeta = document.createElement('meta');
      descriptionMeta.name = 'description';
      descriptionMeta.content = description;
      document.head.appendChild(descriptionMeta);
    }

    let authorMeta = document.querySelector('meta[name="author"]');

    if (!authorMeta) {
      authorMeta = document.createElement('meta');
      authorMeta.setAttribute('name', 'author');
      document.head.appendChild(authorMeta);
    }

    authorMeta.setAttribute('content', 'Polina Skorykh');

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [description, title]);

  return null;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 520);

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="site-shell min-h-[100dvh]">
      <header className="sticky top-0 z-50 border-b border-[#30404A]/10 bg-[#FAFAFC]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            data-testid="link-brand"
          >
            <span className="grid size-10 place-items-center rounded-[14px] bg-[#B8D4C2] text-[#30404A] transition-transform duration-300 group-hover:-rotate-6">
              <BookOpen size={19} strokeWidth={2.2} />
            </span>

            <span className="leading-tight">
              <span className="block text-[17px] font-extrabold tracking-[0.12em] text-[#30404A]">
                ENDO
              </span>
              <span className="block text-[9px] font-bold tracking-[0.12em] text-[#607482]">
                ЗНАТЬ. ПОНИМАТЬ. ДЕЙСТВОВАТЬ.
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0 lg:flex"
            aria-label="Основная навигация"
          >
            {navigation.map((item) => {
              const active = location === item.href;

              const className = `relative rounded-full px-2 py-2 text-[11px] font-bold transition-colors ${
                item.action
                  ? 'bg-[#8FB7A1] text-white shadow-sm hover:bg-[#78a78d]'
                  : active
                    ? 'text-[#30404A]'
                    : 'text-[#607482] hover:text-[#30404A]'
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={className}
                    data-testid="link-nav-feedback"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={className}
                  data-testid={`link-nav-${item.label}`}
                >
                  {item.label}

                  {active && !item.action && (
                    <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[#8FB7A1]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-[#30404A]/12 text-[#30404A] transition-colors hover:bg-[#B8D4C2] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            data-testid="button-mobile-menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            className="max-h-[75dvh] overflow-y-auto border-t border-[#30404A]/10 bg-[#FAFAFC] px-5 py-4 lg:hidden"
            aria-label="Мобильная навигация"
          >
            <div className="mx-auto grid max-w-[1240px] gap-1">
              {navigation.map((item) =>
                item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold text-[#607482] transition-colors hover:bg-[#C9C1E8]/45 hover:text-[#30404A]"
                    data-testid="link-mobile-nav-feedback"
                  >
                    {item.label}
                    <ArrowRight size={16} />
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold ${
                      item.action
                        ? 'bg-[#8FB7A1] text-white'
                        : location === item.href
                          ? 'bg-[#F1EEFA] text-[#30404A]'
                          : 'text-[#607482] hover:bg-[#C9C1E8]/45'
                    }`}
                    data-testid={`link-mobile-nav-${item.label}`}
                  >
                    {item.label}
                    <ArrowRight size={16} />
                  </Link>
                ),
              )}
            </div>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-[#30404A]/10 bg-[#F1EEFA]/65">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr] md:py-16">
          <div>
            <p className="eyebrow">
              Эндометриоз: важно знать
            </p>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#607482]">
              Интерактивный информационно-образовательный проект об
              эндометриозе, его симптомах, диагностике и современных
              подходах к лечению.
            </p>

            <a
              href="mailto:linacare.edu@gmail.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#607482] transition-colors hover:text-[#30404A]"
            >
              <Mail size={16} className="text-[#8FB7A1]" />
              linacare.edu@gmail.com
            </a>
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#30404A]">
              Навигация
            </p>

            <div className="mt-4 grid gap-2">
              {navigation
                .filter(
                  (item) =>
                    !item.external && item.href !== '/' && !item.action,
                )
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="w-fit text-sm text-[#607482] transition-colors hover:text-[#30404A]"
                    data-testid={`link-footer-${item.label}`}
                  >
                    {item.label}
                  </Link>
                ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#30404A]">
              Важно помнить
            </p>

            <p className="mt-4 text-sm leading-7 text-[#607482]">
              Материалы созданы для образования. Они не заменяют консультацию,
              обследование или диагноз специалиста здравоохранения.
            </p>
          </div>
        </div>

        <div className="border-t border-[#30404A]/10 px-5 py-5 text-center text-xs text-[#607482] sm:px-8">
          © 2026 Polina Skorykh · Эндометриоз: важно знать
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
          className="fixed bottom-5 right-5 z-40 rounded-full border border-[#8FB7A1]/50 bg-[#E5F0E9]/95 px-4 py-2.5 text-xs font-extrabold text-[#527D65] shadow-[0_8px_24px_rgba(48,64,74,.12)] backdrop-blur-sm transition-transform hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
          aria-label="Наверх"
        >
          ↑ Наверх
        </button>
      )}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>

      <h2 className="display-font mt-3 text-4xl leading-[1.08] text-[#30404A] sm:text-5xl">
        {title}
      </h2>

      {text && (
        <p className="mt-5 text-base leading-8 text-[#607482]">
          {text}
        </p>
      )}
    </div>
  );
}

export function Disclaimer({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <aside
      className={`rounded-[24px] border border-[#D9829A]/45 bg-[#F7DDE5] ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      }`}
      data-testid="disclaimer"
    >
      <p className="text-sm font-extrabold text-[#B85C76]">
        Важно
      </p>

      <p className="mt-2 text-sm leading-7 text-[#30404A]">
        Этот сайт не ставит диагнозы и не заменяет консультацию врача.
      </p>
    </aside>
  );
}

export function PageIntro({
  eyebrow,
  title,
  text,
  accent = 'mint',
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  text: string;
  accent?: 'mint' | 'lavender' | 'coral';
  breadcrumb?: string;
}) {
  const accentClass =
    accent === 'lavender'
      ? 'bg-[#C9C1E8]'
      : accent === 'coral'
        ? 'bg-[#E8A6B8]'
        : 'bg-[#B8D4C2]';

  return (
    <section className="soft-grid relative border-b border-[#30404A]/10">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="relative max-w-3xl">
          <span
            className={`absolute -left-5 -top-4 h-3 w-20 rounded-full ${accentClass} sm:-left-9`}
          />

          {breadcrumb && (
            <nav
              className="mb-7 flex items-center gap-2 text-xs font-bold text-[#607482]"
              aria-label="Хлебные крошки"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[#30404A]"
              >
                Главная
              </Link>

              <span aria-hidden="true">/</span>

              <span aria-current="page">{breadcrumb}</span>
            </nav>
          )}

          <p className="eyebrow fade-up">{eyebrow}</p>

          <h1 className="display-font fade-up fade-up-delay-1 mt-4 text-5xl leading-[1.03] text-[#30404A] sm:text-7xl">
            {title}
          </h1>

          <p className="fade-up fade-up-delay-2 mt-6 max-w-2xl text-base leading-8 text-[#607482] sm:text-lg">
            {text}
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A] transition-colors hover:text-[#8FB7A1]"
            data-testid="link-page-home"
          >
            <ArrowLeft size={16} />
            На главную
          </Link>
        </div>
      </div>
    </section>
  );
}
