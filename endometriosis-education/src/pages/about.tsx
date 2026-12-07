import { BookOpen, Heart, MessageCircle, Users } from 'lucide-react';
import { Link } from 'wouter';
import { Disclaimer, PageIntro, PageMeta } from '@/components/site-shell';
import { CommonQuestions, MythsFacts } from '@/components/additional-education';

const points = [
  {
    icon: BookOpen,
    title: 'Хроническое состояние',
    text: 'Эндометриоз относится к хроническим состояниям, которые требуют внимательного отношения к симптомам и самочувствию.',
  },
  {
    icon: Users,
    title: 'Может начаться рано',
    text: 'Заболевание может проявляться уже с первой менструации, в том числе в подростковом возрасте.',
  },
  {
    icon: MessageCircle,
    title: 'Опыт у всех разный',
    text: 'Симптомы и их выраженность различаются у разных людей. Важно, чтобы личный опыт был услышан.',
  },
  {
    icon: Heart,
    title: 'Влияет на жизнь',
    text: 'Симптомы могут затрагивать повседневные дела и качество жизни — это важная часть разговора со специалистом.',
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="О заболевании"
        description="Основы об эндометриозе: хроническое состояние, начало в подростковом возрасте и влияние симптомов на качество жизни."
      />

      <PageIntro
        eyebrow="О заболевании"
        title="Сначала — без сложных слов"
        text="Короткий обзор, который помогает составить общую картину и понять, какие вопросы стоит задать дальше."
        accent="mint"
        breadcrumb="О заболевании"
      />

      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <nav
          className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-[#30404A]/10 bg-[#F1EEFA]/55 px-4 py-3 text-sm"
          aria-label="На этой странице"
        >
          <span className="font-extrabold text-[#30404A]">
            На этой странице
          </span>

          <a
            href="#myths"
            className="font-bold text-[#607482] underline decoration-[#8FB7A1] underline-offset-4 hover:text-[#30404A]"
          >
            Мифы и факты
          </a>

          <a
            href="#faq"
            className="font-bold text-[#607482] underline decoration-[#8FB7A1] underline-offset-4 hover:text-[#30404A]"
          >
            Частые вопросы
          </a>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <span className="grid size-16 place-items-center rounded-[22px] bg-[#B8D4C2] text-[#30404A]">
              <BookOpen size={28} />
            </span>

            <h2 className="display-font mt-7 text-4xl leading-tight text-[#30404A] sm:text-5xl">
              Знать о состоянии — значит лучше понимать себя
            </h2>
          </div>

          <div className="max-w-2xl text-base leading-8 text-[#607482]">
            <p>
              Эндометриоз — хроническое заболевание, при котором ткань,
              сходная с эндометрием, располагается за пределами полости матки.
              Заболевание может проявляться уже с первой менструации, в том
              числе в подростковом возрасте. Симптомы и их выраженность
              могут различаться.
            </p>

            <p className="mt-5">
              Для некоторых людей проявления заметно влияют на повседневные
              дела и качество жизни. Поэтому важно не обесценивать свой опыт
              и обращаться за медицинской консультацией, если что-то вызывает
              вопросы или беспокойство.
            </p>

            <p className="mt-5">
              Этот ресурс создан для образования. Он помогает познакомиться
              с темой, но не является диагностическим инструментом.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-[26px] border border-[#30404A]/10 bg-white/75 p-6 sm:p-7"
            >
              <Icon size={22} className="text-[#8FB7A1]" />

              <h3 className="mt-5 text-lg font-extrabold text-[#30404A]">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#607482]">
                {text}
              </p>
            </article>
          ))}
        </div>

        <MythsFacts />
        <CommonQuestions />

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <Disclaimer />

          <Link
            href="/symptoms"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8FB7A1] px-6 py-3.5 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5"
          >
            Перейти к симптомам
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}