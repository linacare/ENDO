import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  HeartPulse,
  Search,
  Sparkles,
  Star,
  ClipboardList,
} from "lucide-react";
import { Link } from "wouter";

import { Disclaimer, PageMeta } from "@/components/site-shell";
import { EvidenceSection } from "@/components/evidence-section";
import { LotusIllustration } from "@/components/lotus-illustration";

const topics = [
  {
    href: "/symptoms",
    label: "01",
    title: "Симптомы",
    text: "Разберитесь, какие проявления могут сопровождать эндометриоз и почему опыт каждого человека индивидуален.",
    icon: HeartPulse,
    className: "bg-[#F1EEFA]",
  },
  {
    href: "/diagnosis",
    label: "02",
    title: "Диагностика",
    text: "Узнайте, как врачи выявляют заболевание и почему важно подробно описывать свои симптомы.",
    icon: Search,
    className: "bg-[#B8D4C2]/65",
  },
  {
    href: "/treatment",
    label: "03",
    title: "Лечение",
    text: "Познакомьтесь с основными подходами к лечению и контролю симптомов.",
    icon: Sparkles,
    className: "bg-[#F7DDE5]",
  },
  {
    href: "/preparation",
    label: "04",
    title: "Как подготовиться к врачу",
    text: "Узнайте, что записать перед приёмом, о чём рассказать специалисту и какие вопросы задать.",
    icon: ClipboardList,
    className: "bg-[#E5EDF7]",
  },
];

export default function Home() {
  const [feedbackRating, setFeedbackRating] = useState<number | null>(null);

  const scrollToIntro = () => {
    document.getElementById("intro")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <PageMeta
        title="Эндометриоз: важно знать."
        description="Информационно-образовательный ресурс об эндометриозе у подростков: симптомы, диагностика, лечение и подготовка к визиту к врачу."
      />

      {/* Главный экран */}
      <section
        className="relative min-w-0 overflow-hidden border-b border-[#806F7B]/10"
        style={{
          background:
            "linear-gradient(115deg, #FCF6F0 0%, #FBF1F2 54%, #F3EFFA 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#D9CDE3]/40 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -bottom-32 left-1/4 size-80 rounded-full bg-[#F3DCE2]/55 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid min-w-0 max-w-[1240px] gap-8 px-5 pb-14 pt-14 sm:gap-12 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16 lg:py-16">
          <div className="min-w-0 max-w-3xl">
            <p className="eyebrow fade-up">
              Информационно-образовательный проект
            </p>

            <h1 className="display-font fade-up fade-up-delay-1 mt-5 w-full max-w-full text-[clamp(32px,8.5vw,76px)] leading-[1.05] text-[#30404A]">
              ЭНДОМЕТРИОЗ:
              <span className="mt-3 block text-[#B85C78]">Важно знать</span>
            </h1>

            <p className="fade-up fade-up-delay-2 mt-7 max-w-xl text-base leading-8 text-[#607482] sm:text-xl">
              Разберись в эндометриозе. Узнай больше о симптомах. Пойми, когда
              стоит обратиться к врачу.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#607482]">
              Научная информация о заболевании, его симптомах, диагностике и
              современных подходах к лечению.
            </p>

            <div className="fade-up fade-up-delay-3 mt-9 flex min-w-0 flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <button
                type="button"
                onClick={scrollToIntro}
                className="group inline-flex min-w-0 items-center justify-center gap-3 rounded-full bg-[#8FB7A1] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(143,183,161,.2)] transition-transform hover:-translate-y-0.5"
                data-testid="button-learn-more"
              >
                Узнать больше
                <ArrowDown
                  size={17}
                  className="shrink-0 transition-transform group-hover:translate-y-0.5"
                />
              </button>

              <Link
                href="/quiz"
                className="inline-flex min-w-0 items-center justify-center gap-3 rounded-full border border-[#30404A]/15 bg-white/70 px-6 py-3.5 text-sm font-extrabold text-[#30404A] transition-colors hover:bg-[#F1EEFA]"
                data-testid="link-home-quiz"
              >
                Пройти опрос
                <ArrowRight size={17} className="shrink-0" />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto min-w-0 w-full max-w-[580px] overflow-hidden lg:justify-self-end">
            <LotusIllustration className="block h-auto w-full max-w-full" />
          </div>
        </div>
      </section>

      {/* О заболевании */}
      <section
        id="intro"
        className="mx-auto min-w-0 max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="grid min-w-0 gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-24">
          <div className="min-w-0">
            <p className="eyebrow">Начнём с основ</p>

            <h2 className="display-font mt-4 text-4xl leading-tight text-[#30404A] sm:text-5xl">
              Что такое эндометриоз?
            </h2>
          </div>

          <div className="min-w-0 max-w-2xl">
            <p className="text-lg leading-8 text-[#607482]">
              Эндометриоз — хроническое состояние, при котором ткань, похожая на
              слизистую оболочку матки, располагается за пределами матки и может
              вызывать воспаление и боль.
            </p>

            <p className="mt-5 text-base leading-8 text-[#607482]">
              Симптомы различаются у разных людей и могут влиять на повседневную
              жизнь и её качество. Этот сайт помогает подготовиться к разговору
              со специалистом, но не ставит диагнозы.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A] underline decoration-[#8FB7A1] decoration-2 underline-offset-8 transition-colors hover:text-[#8FB7A1]"
              data-testid="link-home-about"
            >
              Подробнее о заболевании
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Навигация по разделам */}
      <section className="min-w-0 overflow-hidden bg-white/45 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="eyebrow">Навигация по теме</p>

              <h2 className="display-font mt-4 text-4xl text-[#30404A] sm:text-5xl">
                Изучите тему подробнее
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#607482]">
              Выберите раздел, который вас интересует.
            </p>
          </div>

          <div className="mt-10 grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => {
              const Icon = topic.icon;

              return (
                <article
                  key={topic.href}
                  className={`group min-w-0 rounded-[28px] border border-[#30404A]/10 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${topic.className}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-extrabold tracking-[.14em] text-[#30404A]/60">
                      {topic.label}
                    </span>

                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-[#30404A]">
                      <Icon size={20} />
                    </span>
                  </div>

                  <h3 className="display-font mt-14 text-2xl text-[#30404A]">
                    {topic.title}
                  </h3>

                  <p className="mt-4 min-h-24 text-sm leading-7 text-[#607482]">
                    {topic.text}
                  </p>

                  <Link
                    href={topic.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A]"
                    data-testid={`link-topic-${topic.title}`}
                  >
                    Подробнее
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Научные данные */}
      <EvidenceSection compact />

      {/* Приглашение пройти опрос */}
      <section className="mx-auto min-w-0 max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative min-w-0 overflow-hidden rounded-[32px] bg-[#30404A] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-14 -top-20 size-60 rounded-full bg-[#C9C1E8]/30 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative min-w-0 max-w-2xl">
            <p className="eyebrow !text-[#B8D4C2]">Следующий шаг</p>

            <h2 className="display-font mt-4 text-4xl leading-tight sm:text-5xl">
              Хотите обратить внимание на свои симптомы?
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/75">
              Ответьте на несколько вопросов о своём самочувствии. Опрос носит
              информационный характер и не ставит диагноз.
            </p>

            <Link
              href="/quiz"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#B8D4C2] px-6 py-3.5 text-sm font-extrabold text-[#30404A] transition-transform hover:-translate-y-0.5"
              data-testid="link-quiz-cta"
            >
              Пройти опрос
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="mt-10 max-w-3xl">
          <Disclaimer compact />
        </div>
      </section>

      {/* Оценка сайта */}
      <section className="min-w-0 overflow-hidden border-y border-[#30404A]/10 bg-[#F1EEFA]/55 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[760px] rounded-[28px] border border-[#C9C1E8]/70 bg-white/75 p-6 sm:p-8">
          <h2
            id="feedback-heading"
            className="display-font text-3xl text-[#30404A] sm:text-4xl"
          >
            Как вам сайт?
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#607482]">
            Оцените проект и, если хотите, поделитесь своим мнением.
          </p>

          <div className="mt-6">
            <div
              className="flex gap-1"
              aria-label="Оценка от 1 до 5 звёзд"
              role="group"
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFeedbackRating(value)}
                  className="grid size-10 place-items-center rounded-full text-[#D9829A] transition-colors hover:bg-[#F7DDE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9829A]"
                  aria-label={`Оценка: ${value} из 5`}
                  aria-pressed={feedbackRating === value}
                  data-testid={`button-feedback-rating-${value}`}
                >
                  <Star
                    size={22}
                    fill={
                      feedbackRating !== null && value <= feedbackRating
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
              ))}
            </div>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdXRFfaHUqbnMixQEx84ey-Zqj6yxZtwJuCIBcibJJuH74ijA/viewform?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#8FB7A1] px-6 py-3 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5"
            >
              Оставить отзыв →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
