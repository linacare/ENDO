import { ChevronDown, ExternalLink } from "lucide-react";

const sources = {
  who: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
  acog: "https://doi.org/10.1097/AOG.0000000000006181",
  adolescent: "https://pubmed.ncbi.nlm.nih.gov/41610736/",
  eshre:
    "https://www.eshre.eu/-/media/sitecore-files/Guidelines/Endometriosis/ESHRE-GUIDELINE-ENDOMETRIOSIS-2022_1.pdf",
  adenomyosis: "https://www.nhs.uk/conditions/adenomyosis/",
};

function SourceLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#30404A] underline decoration-[#8FB7A1] decoration-2 underline-offset-4 hover:text-[#8FB7A1]"
    >
      Источник: {children} <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

export function MythsFacts() {
  const items = [
    {
      myth: "Сильная боль во время месячных всегда нормальна.",
      fact: "Сильная, повторяющаяся боль или боль, которая мешает обычным делам, — повод обсудить самочувствие со специалистом. У боли могут быть разные причины; сама по себе она не подтверждает эндометриоз.",
      source: "ACOG",
      href: sources.acog,
    },
    {
      myth: "Эндометриоз бывает только у взрослых.",
      fact: "Эндометриоз может начаться с первых менструаций. У подростков симптомы могут быть разными, поэтому важно рассказывать специалисту о том, что беспокоит.",
      source: "WHO и PubMed",
      href: sources.adolescent,
    },
    {
      myth: "Нормальное УЗИ всегда исключает эндометриоз.",
      fact: "УЗИ помогает в обследовании, но отрицательный результат не всегда исключает заболевание, особенно поверхностные формы. Результаты оценивает специалист вместе с симптомами и историей здоровья.",
      source: "ESHRE",
      href: sources.eshre,
    },
    {
      myth: "Беременность излечивает эндометриоз.",
      fact: "Беременность не является лечением и не гарантирует улучшения симптомов или замедления заболевания. Её не следует рекомендовать только ради лечения эндометриоза.",
      source: "ESHRE",
      href: sources.eshre,
    },
  ];

  return (
    <section
      id="myths"
      className="mt-16 scroll-mt-28"
      aria-labelledby="myths-heading"
    >
      <p className="eyebrow">Проверяем распространённые утверждения</p>
      <h2
        id="myths-heading"
        className="display-font mt-3 text-4xl text-[#30404A] sm:text-5xl"
      >
        Мифы и факты
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item, index) => (
          <article
            key={item.myth}
            className="rounded-[26px] border border-[#30404A]/10 bg-white/80 p-6 sm:p-7"
            data-testid={`card-myth-${index + 1}`}
          >
            <p className="text-xs font-extrabold uppercase tracking-[.12em] text-[#B85C76]">
              Миф
            </p>
            <h3 className="mt-2 text-lg font-extrabold leading-7 text-[#30404A]">
              {item.myth}
            </h3>
            <p className="mt-5 text-xs font-extrabold uppercase tracking-[.12em] text-[#527A63]">
              Факт
            </p>
            <p className="mt-2 text-sm leading-7 text-[#607482]">{item.fact}</p>
            <SourceLink href={item.href}>{item.source}</SourceLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CommonQuestions() {
  const questions = [
    {
      question: "Может ли эндометриоз начаться в подростковом возрасте?",
      answer: (
        <>
          Да. Эндометриоз может начаться с первых менструаций. Если боль или
          другие симптомы мешают повседневной жизни, их можно обсудить с
          медицинским специалистом.{" "}
          <a
            className="font-bold underline decoration-[#8FB7A1] underline-offset-4"
            href={sources.adolescent}
            target="_blank"
            rel="noreferrer"
          >
            Обзор исследования подросткового эндометриоза в PubMed
          </a>
          .
        </>
      ),
    },
    {
      question: "Всегда ли сильная боль при менструации означает эндометриоз?",
      answer: (
        <>
          Нет. У боли могут быть разные причины, и по одному симптому диагноз
          поставить нельзя. Повторяющуюся или мешающую обычным делам боль стоит
          обсудить со специалистом.
        </>
      ),
    },
    {
      question: "Может ли нормальное УЗИ исключить эндометриоз?",
      answer: (
        <>
          Нет, не всегда. Отрицательный результат визуализации не исключает все
          формы заболевания, в частности поверхностные очаги. Обследование и
          дальнейшие шаги определяет специалист.{" "}
          <a
            className="font-bold underline decoration-[#8FB7A1] underline-offset-4"
            href={sources.eshre}
            target="_blank"
            rel="noreferrer"
          >
            Рекомендации ESHRE
          </a>
          .
        </>
      ),
    },
    {
      question: "Как обычно обсуждают диагностику?",
      answer: (
        <>
          Специалист учитывает симптомы и историю здоровья, а при необходимости
          — результаты осмотра и визуализации. Подход зависит от конкретной
          ситуации; сайт и опрос не ставят диагноз.
        </>
      ),
    },
    {
      question: "Беременность лечит эндометриоз?",
      answer: (
        <>
          Беременность не является лечением: симптомы могут меняться, но
          улучшение не гарантировано. Руководство ESHRE не рекомендует
          советовать беременность с единственной целью лечения эндометриоза.
        </>
      ),
    },
    {
      question: "Какие варианты лечения можно обсудить?",
      answer: (
        <>
          Специалист может обсудить контроль боли, гормональную терапию и, в
          отдельных ситуациях, хирургическое лечение. Выбор зависит от
          симптомов, предпочтений и индивидуальной медицинской оценки.
        </>
      ),
    },
  ];

  return (
    <section
      id="faq"
      className="mt-16 scroll-mt-28"
      aria-labelledby="faq-heading"
    >
      <p className="eyebrow">Короткие ответы</p>
      <h2
        id="faq-heading"
        className="display-font mt-3 text-4xl text-[#30404A] sm:text-5xl"
      >
        Часто задаваемые вопросы
      </h2>
      <div className="mt-8 space-y-3">
        {questions.map((item, index) => (
          <details
            key={item.question}
            className="group rounded-[22px] border border-[#30404A]/10 bg-white/80 p-5 sm:p-6"
            data-testid={`faq-item-${index + 1}`}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-extrabold text-[#30404A] [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                size={19}
                className="shrink-0 text-[#8FB7A1] transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-4 text-sm leading-7 text-[#607482]">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function MedicalGlossary() {
  const terms = [
    [
      "Эндометриоз",
      "Хроническое заболевание, при котором ткань, похожая на слизистую оболочку матки, растёт за её пределами.",
    ],
    [
      "Эндометрий",
      "Слизистая оболочка, выстилающая внутреннюю поверхность матки.",
    ],
    ["Дисменорея", "Боль, связанная с менструацией."],
    [
      "Хроническая тазовая боль",
      "Длительная или повторяющаяся боль в области таза; она может сохраняться и вне менструации.",
    ],
    [
      "Лапароскопия",
      "Операция через небольшие разрезы с использованием камеры и инструментов; её применение обсуждает медицинская команда.",
    ],
    [
      "Гормональная терапия",
      "Лекарственное лечение, которое влияет на гормональные процессы и может применяться для контроля симптомов. Подбор и возможные эффекты обсуждают со специалистом.",
    ],
    [
      "Ультразвуковое исследование (УЗИ)",
      "Метод визуализации с использованием звуковых волн. Он помогает оценить органы малого таза, но отрицательный результат не исключает все формы эндометриоза.",
    ],
    [
      "Аденомиоз",
      "Состояние, при котором ткань слизистой оболочки матки находится в мышечной стенке матки. Это отдельное состояние, отличное от эндометриоза, при котором подобная ткань находится за пределами матки.",
    ],
  ] as const;

  return (
    <section
      id="glossary"
      className="mt-14 scroll-mt-28"
      aria-labelledby="glossary-heading"
    >
      <p className="eyebrow">Основные термины</p>
      <h2
        id="glossary-heading"
        className="display-font mt-3 text-4xl text-[#30404A] sm:text-5xl"
      >
        Медицинский словарь
      </h2>
      <dl className="mt-8 grid gap-3 sm:grid-cols-2">
        {terms.map(([term, definition], index) => (
          <div
            key={term}
            className="rounded-[22px] border border-[#30404A]/10 bg-white/80 p-5 sm:p-6"
            data-testid={`glossary-entry-${index + 1}`}
          >
            <dt className="font-extrabold text-[#30404A]">{term}</dt>
            <dd className="mt-2 text-sm leading-7 text-[#607482]">
              {definition}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 rounded-2xl border border-[#C9C1E8]/70 bg-[#F1EEFA]/60 p-5 text-sm leading-7 text-[#607482]">
        <strong className="text-[#30404A]">Коротко о различии:</strong> при
        эндометриозе ткань, похожая на эндометрий, растёт вне матки; при
        аденомиозе такая ткань находится в мышечной стенке матки. Эти состояния
        различны, хотя могут встречаться одновременно.{" "}
        <a
          className="font-bold text-[#30404A] underline decoration-[#8FB7A1] underline-offset-4"
          href={sources.adenomyosis}
          target="_blank"
          rel="noreferrer"
        >
          Источник: NHS
        </a>
      </p>
      <SourceLink href={sources.who}>
        WHO — об эндометриозе и диагностике
      </SourceLink>
    </section>
  );
}

export function AppointmentGuide() {
  const tips = [
    "Когда начались симптомы и как часто они возникают.",
    "Как симптомы связаны с менструальным циклом, если такая связь заметна.",
    "Как боль или другие проявления влияют на учёбу, сон, отдых и повседневные дела.",
    "Какие вопросы вы хотите задать и что хотели бы понять после консультации.",
  ];

  const questions = [
    "Какие возможные причины могут объяснять мои симптомы?",
    "Какие обследования могут понадобиться и зачем?",
    "Что можно сделать для контроля боли и других проявлений?",
    "Когда стоит обратиться повторно, если симптомы сохраняются?",
  ];

  return (
    <section
      id="appointment-guide"
      className="mt-14 scroll-mt-28 rounded-[28px] border border-[#B8D4C2]/70 bg-[#F7F9F5] p-6 sm:p-8"
      aria-labelledby="appointment-heading"
    >
      <p className="eyebrow">Практическая памятка</p>

      <h2
        id="appointment-heading"
        className="display-font mt-3 text-3xl text-[#30404A] sm:text-4xl"
      >
        Подготовка к разговору со специалистом
      </h2>

      <p className="mt-4 max-w-3xl text-sm leading-7 text-[#607482]">
        Обсудить симптомы с медицинским специалистом стоит, если сильная или
        повторяющаяся боль сохраняется, усиливается либо мешает учёбе, сну и
        повседневным делам. Это не означает, что причина обязательно в
        эндометриозе.
      </p>

      <div className="mt-8">
        <h3 className="text-sm font-extrabold text-[#30404A]">
          1. Что полезно записать перед консультацией
        </h3>

        <ul className="mt-4 grid gap-3 text-sm leading-7 text-[#607482] sm:grid-cols-2">
          {tips.map((tip) => (
            <li key={tip} className="flex gap-3">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-[#8FB7A1]" />
              {tip}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm leading-7 text-[#607482]">
          Дневник симптомов может помочь заметить изменения и подробнее
          рассказать о самочувствии. Однако его ведение не является обязательным
          условием обращения к врачу и не должно откладывать консультацию.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-extrabold text-[#30404A]">
          2. Какие вопросы можно задать
        </h3>

        <ul className="mt-4 grid gap-3 text-sm leading-7 text-[#607482] sm:grid-cols-2">
          {questions.map((question) => (
            <li key={question} className="flex gap-3">
              <span className="mt-2 size-2 shrink-0 rounded-full bg-[#C9C1E8]" />
              {question}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-[22px] border border-[#C9C1E8]/60 bg-white/80 p-5 sm:p-6">
        <h3 className="text-sm font-extrabold text-[#30404A]">
          3. Если вы обращаетесь к врачу впервые
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#607482]">
          Можно заранее узнать, как будет проходить консультация, и попросить
          специалиста объяснить непонятные медицинские термины. Если вам так
          комфортнее, можно прийти с родителем или другим взрослым, которому вы
          доверяете. Также можно заранее уточнить в медицинской организации
          правила конфиденциальности для несовершеннолетних.
        </p>
      </div>

      <div className="mt-6 rounded-[22px] bg-[#E8F0E9] p-5">
        <p className="text-sm font-extrabold text-[#30404A]">
          Главное, что стоит помнить
        </p>

        <p className="mt-2 text-sm leading-7 text-[#607482]">
          Не нужно самостоятельно ставить себе диагноз или доказывать наличие
          заболевания. Достаточно рассказать о том, что вас беспокоит. Ваши
          вопросы и ощущения заслуживают внимания.
        </p>
      </div>

      <p className="mt-5 text-xs leading-6 text-[#607482]">
        Материал носит образовательный характер и не заменяет индивидуальную
        медицинскую консультацию.{" "}
        <a
          className="font-bold text-[#30404A] underline decoration-[#8FB7A1] underline-offset-4"
          href="https://www.who.int/news-room/fact-sheets/detail/endometriosis"
          target="_blank"
          rel="noreferrer"
        >
          Источник: WHO
        </a>
      </p>
    </section>
  );
}
