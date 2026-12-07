import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { Disclaimer, PageIntro, PageMeta } from '@/components/site-shell';

type TopicPageProps = {
  title: string;
  description: string;
  accent: 'mint' | 'lavender' | 'coral';
  intro: string;
  items: { title: string; text: string }[];
  nextHref: string;
  nextLabel: string;
  previousHref: string;
  previousLabel: string;
  contextText: string;
  quickLinks?: { href: string; label: string }[];
};

export function TopicPage({ title, description, accent, intro, items, nextHref, nextLabel, previousHref, previousLabel, contextText, quickLinks = [] }: TopicPageProps) {
  return (
    <>
      <PageMeta title={title} description={description} />
      <PageIntro eyebrow="Раздел проекта" title={title} text={intro} accent={accent} breadcrumb={title} />
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        {quickLinks.length > 0 && (
          <nav className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-[#30404A]/10 bg-[#F1EEFA]/55 px-4 py-3 text-sm" aria-label="На этой странице">
            <span className="font-extrabold text-[#30404A]">На этой странице</span>
            {quickLinks.map((link) => <a key={link.href} href={link.href} className="font-bold text-[#607482] underline decoration-[#8FB7A1] underline-offset-4 hover:text-[#30404A]">{link.label}</a>)}
          </nav>
        )}
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="eyebrow">Главное</p>
            <h2 className="display-font mt-4 text-4xl leading-tight text-[#30404A] sm:text-5xl">О чём важно помнить</h2>
          </div>
          <div className="grid gap-4">
            {items.map((item) => (
              <article key={item.title} className="rounded-[26px] border border-[#30404A]/10 bg-white/75 p-6 sm:p-7">
                <div className="flex gap-4">
                  <CheckCircle2 className="mt-1 shrink-0 text-[#8FB7A1]" size={21} />
                  <div>
                    <h3 className="text-lg font-extrabold text-[#30404A]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#607482]">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-12">
          <Disclaimer />
          <div className="mt-8 rounded-[24px] border border-[#30404A]/10 bg-[#FAFAFC] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#607482]">{contextText}</p>
            <Link href={nextHref} className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A] underline decoration-[#8FB7A1] decoration-2 underline-offset-4 hover:text-[#8FB7A1]">
              {nextLabel} <ArrowRight size={16} />
            </Link>
          </div>
          <nav className="mt-7 flex flex-wrap items-center justify-between gap-4 text-sm font-extrabold" aria-label="Навигация по разделам">
            <Link href={previousHref} className="inline-flex items-center gap-2 text-[#607482] hover:text-[#30404A]"><ArrowRight className="rotate-180" size={16} /> {previousLabel}</Link>
            <Link href={nextHref} className="inline-flex items-center gap-2 text-[#607482] hover:text-[#30404A]">{nextLabel} <ArrowRight size={16} /></Link>
          </nav>
        </div>
      </section>
    </>
  );
}