import {
  BookOpen,
  Target,
  Users,
  Microscope,
  Lightbulb,
  ListChecks,
  CalendarDays,
} from 'lucide-react';

import {
  PageMeta,
  PageIntro,
  SectionHeading,
  Disclaimer,
} from '@/components/site-shell';

const projectTasks = [
  'Изучить научную и медицинскую информацию об эндометриозе.',
  'Рассмотреть основные симптомы заболевания и особенности его проявления у подростков.',
  'Изучить современные подходы к диагностике и лечению.',
  'Систематизировать достоверную информацию в доступной форме.',
  'Разработать интерактивный образовательный ресурс с информационными разделами и опросом.',
];

const audiences = [
  {
    title: 'Подростки',
    text: 'Чтобы лучше понимать особенности своего здоровья и знать, какие симптомы требуют внимания.',
  },
  {
    title: 'Родители',
    text: 'Чтобы помочь лучше разобраться в заболевании и поддержать подростка.',
  },
  {
    title: 'Педагоги и другие читатели',
    text: 'Чтобы получить базовые знания об эндометриозе и повысить осведомлённость о проблеме.',
  },
];

const sources = [
  {
    name: 'World Health Organization (WHO)',
    text: 'Международная информация о распространённости эндометриоза и его влиянии на здоровье.',
  },
  {
    name: 'American College of Obstetricians and Gynecologists (ACOG)',
    text: 'Клинические рекомендации и материалы по вопросам женского репродуктивного здоровья.',
  },
  {
    name: 'European Society of Human Reproduction and Embryology (ESHRE)',
    text: 'Научные рекомендации по диагностике и лечению эндометриоза.',
  },
  {
    name: 'Научные публикации',
    text: 'Исследования, посвящённые эндометриозу, в том числе его проявлениям в подростковом возрасте.',
  },
];

export default function Project() {
  return (
    <>
      <PageMeta
        title="О проекте"
        description="Информация о проекте «Эндометриоз: важно знать»: актуальность, цель, задачи, аудитория и научная основа."
      />

      <PageIntro
        eyebrow="Знакомство с проектом"
        title="О проекте"
        text="Почему важно говорить об эндометриозе, откуда появилась идея этого ресурса и какую задачу он помогает решить."
        accent="lavender"
        breadcrumb="О проекте"
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow">Эндометриоз: важно знать</p>

              <h2 className="display-font mt-4 text-4xl leading-tight text-[#30404A] sm:text-5xl">
                Знание — первый шаг к пониманию
              </h2>

              <p className="mt-6 text-base leading-8 text-[#607482]">
                «Эндометриоз: важно знать» — интерактивный
                информационно-образовательный проект, посвящённый
                одному из распространённых гинекологических заболеваний.
              </p>

              <p className="mt-4 text-base leading-8 text-[#607482]">
                Особое внимание уделяется проявлениям эндометриоза
                в подростковом возрасте, вопросам своевременного
                обращения за медицинской помощью и доступности
                достоверной информации.
              </p>
            </div>

            <div className="rounded-[32px] bg-[#F1EEFA] p-8 sm:p-10">
              <div className="grid size-14 place-items-center rounded-2xl bg-white text-[#8E82B8]">
                <BookOpen size={27} />
              </div>

              <p className="mt-7 text-2xl font-extrabold leading-snug text-[#30404A]">
                Знать.
                <br />
                Понимать.
                <br />
                Действовать.
              </p>

              <p className="mt-5 text-sm leading-7 text-[#607482]">
                Главная идея проекта — сделать сложную медицинскую
                информацию более понятной и доступной.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1EEFA]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Почему это важно"
            title="Актуальность проекта"
            text="Эндометриоз может начинаться уже в подростковом возрасте, однако информация о заболевании не всегда доступна и понятна тем, кому она необходима."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-[26px] border border-[#30404A]/10 bg-white p-7">
              <Lightbulb size={25} className="text-[#D58CA1]" />
              <h3 className="mt-5 text-lg font-extrabold text-[#30404A]">
                Недостаток осведомлённости
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#607482]">
                Недостаточные знания о заболевании могут затруднять
                распознавание симптомов и своевременное обращение
                к специалисту.
              </p>
            </div>

            <div className="rounded-[26px] border border-[#30404A]/10 bg-white p-7">
              <Users size={25} className="text-[#8FB7A1]" />
              <h3 className="mt-5 text-lg font-extrabold text-[#30404A]">
                Важность информации для подростков
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#607482]">
                Доступное объяснение симптомов и особенностей заболевания
                помогает подросткам лучше понимать своё здоровье
                и не игнорировать беспокоящие проявления.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Направление работы"
            title="Цель и задачи"
            text="Проект объединяет изучение медицинской информации и разработку цифрового образовательного ресурса."
          />

          <div className="mt-10 rounded-[28px] bg-[#E5F0E9] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <Target size={25} className="text-[#527D65]" />
              <h3 className="text-lg font-extrabold text-[#30404A]">
                Цель проекта
              </h3>
            </div>

            <p className="mt-4 text-base leading-8 text-[#30404A]">
              Разработать интерактивный информационно-образовательный
              ресурс, который систематизирует достоверные сведения
              об эндометриозе, уделяя особое внимание его проявлениям
              у подростков, и способствует повышению осведомлённости
              о заболевании.
            </p>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-3">
              <ListChecks size={25} className="text-[#8E82B8]" />
              <h3 className="text-xl font-extrabold text-[#30404A]">
                Задачи проекта
              </h3>
            </div>

            <div className="mt-6 grid gap-3">
              {projectTasks.map((task, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-2xl border border-[#30404A]/10 bg-white p-5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F1EEFA] text-sm font-extrabold text-[#8E82B8]">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-7 text-[#607482]">
                    {task}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1EEFA]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Для кого создан ресурс"
            title="Целевая аудитория"
            text="Проект рассчитан на широкую аудиторию, которой важно получать понятную и достоверную информацию о заболевании."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {audiences.map((audience, index) => (
              <div
                key={audience.title}
                className="rounded-[26px] border border-[#30404A]/10 bg-white p-7"
              >
                <span className="text-sm font-extrabold text-[#8E82B8]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-[#30404A]">
                  {audience.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#607482]">
                  {audience.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Достоверность информации"
            title="Научная основа"
            text="При подготовке материалов используются публикации и информационные ресурсы медицинских организаций и научного сообщества."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {sources.map((source) => (
              <div
                key={source.name}
                className="rounded-[24px] border border-[#30404A]/10 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <Microscope size={21} className="shrink-0 text-[#8FB7A1]" />
                  <h3 className="text-sm font-extrabold leading-6 text-[#30404A]">
                    {source.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-[#607482]">
                  {source.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm leading-7 text-[#607482]">
            Полный перечень использованных материалов и публикаций
            представлен в разделе «Источники».
          </p>
        </div>
      </section>

      <section className="bg-[#F1EEFA]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Информация о ресурсе"
            title="Паспорт сайта"
            text="Основные сведения об образовательном проекте."
          />

          <div className="mt-9 rounded-[28px] border border-[#30404A]/10 bg-white p-7 sm:p-9">
            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E82B8]">
                  Название
                </p>
                <p className="mt-2 font-extrabold text-[#30404A]">
                  Эндометриоз: важно знать
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E82B8]">
                  Тип ресурса
                </p>
                <p className="mt-2 font-extrabold text-[#30404A]">
                  Интерактивный образовательный сайт
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E82B8]">
                  Автор
                </p>
                <p className="mt-2 font-extrabold text-[#30404A]">
                  Полина Скорых
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E82B8]">
                  Дата публикации
                </p>
                <p className="mt-2 font-extrabold text-[#30404A]">
                  27 сентября 2026 года
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E82B8]">
                  Последнее обновление
                </p>
                <p className="mt-2 font-extrabold text-[#30404A]">
                  20 ноября 2026 года
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E82B8]">
                  Контакт
                </p>
                <a
                  href="mailto:linacare.edu@gmail.com"
                  className="mt-2 inline-block font-extrabold text-[#527D65] hover:underline"
                >
                  linacare.edu@gmail.com
                </a>
              </div>

            </div>

            <div className="mt-7 border-t border-[#30404A]/10 pt-6">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#30404A]">
                <CalendarDays size={18} className="text-[#8E82B8]" />
                Актуальность материалов
              </div>
              <p className="mt-2 text-sm leading-7 text-[#607482]">
                Последняя проверка медицинской и научной информации:
                20 ноября 2026 года.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
              <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
                <Disclaimer />
              </div>
            </section>
          </>
        );
      }
