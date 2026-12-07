import { BookOpen, Heart, Mail } from 'lucide-react';
import { Link } from 'wouter';
import { Disclaimer, PageIntro, PageMeta } from '@/components/site-shell';

export default function Author() {
  return (
    <>
      <PageMeta
        title="Об авторе"
        description="Информация об авторе образовательного проекта ENDO."
      />

      <PageIntro
        eyebrow="Об авторе"
        title="За проектом стоит человек"
        text="Немного о том, кто создал этот образовательный ресурс и почему эта тема важна."
        accent="lavender"
        breadcrumb="Об авторе"
      />

      <section className="mx-auto max-w-[1000px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="rounded-[28px] border border-[#C9C1E8]/70 bg-[#F1EEFA]/70 p-7 sm:p-12">
          <div className="grid size-16 place-items-center rounded-[22px] bg-white/80 text-[#8FB7A1]">
            <BookOpen size={28} />
          </div>

          <p className="eyebrow mt-8">Автор проекта</p>

          <h2 className="display-font mt-3 text-3xl text-[#30404A] sm:text-5xl">
            Полина Скорых
          </h2>

          <p className="mt-6 text-base leading-8 text-[#607482]">
            Ученица 10 класса, автор исследовательского проекта
            «ENDO
            Знать. Понимать. Действовать.».
          </p>

          <p className="mt-4 text-base leading-8 text-[#607482]">
            Этот проект посвящён изучению эндометриоза, его проявлений
            у подростков, современным подходам к диагностике и лечению.
          </p>

          <p className="mt-4 text-base leading-8 text-[#607482]">
            Цель моей работы — сделать научно обоснованную информацию
            о заболевании более доступной и помочь подросткам лучше
            понимать своё здоровье.
          </p>

          <div className="mt-8 flex items-center gap-3 border-t border-[#30404A]/10 pt-6">
            <Heart size={19} className="shrink-0 text-[#8FB7A1]" />
            <p className="text-sm leading-7 text-[#607482]">
              ENDO — образовательный проект о том, почему важно знать,
              понимать и действовать.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#30404A]/10 bg-white/75 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#E5F0E9] text-[#6F9C82]">
                <Mail size={21} />
              </div>

              <div>
                <h3 className="font-extrabold text-[#30404A]">
                  Связаться с автором
                </h3>
                <p className="mt-1 text-sm text-[#607482]">
                  Вопросы, предложения и обратная связь
                </p>
              </div>
            </div>

            <a
              href="mailto:linacare.edu@gmail.com"
              className="mt-5 inline-flex items-center gap-2 break-all text-sm font-bold text-[#607482] underline decoration-[#8FB7A1] underline-offset-4 transition-colors hover:text-[#30404A]"
            >
              linacare.edu@gmail.com
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <Disclaimer />

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8FB7A1] px-6 py-3.5 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5"
          >
            На главную
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
