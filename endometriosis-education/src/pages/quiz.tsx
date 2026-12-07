import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  RotateCcw,
} from "lucide-react";
import { Link } from "wouter";
import { PageIntro, PageMeta } from "@/components/site-shell";

type Option = {
  label: string;
  value: string;
};

type Question = {
  id: string;
  question: string;
  options: Option[];
};

const questions: Question[] = [
  {
    id: "pain",
    question: "Насколько сильной бывает боль во время менструации?",
    options: [
      { label: "Боли нет или она почти не ощущается", value: "none" },
      { label: "Лёгкая боль, которая обычно не мешает", value: "mild" },
      { label: "Умеренная боль, иногда мешает делам", value: "moderate" },
      {
        label: "Сильная боль, из-за которой трудно заниматься обычными делами",
        value: "severe",
      },
      {
        label: "Очень сильная боль, которая заметно ограничивает жизнь",
        value: "very-severe",
      },
    ],
  },
  {
    id: "daily-life",
    question:
      "Насколько боль во время менструации влияет на вашу повседневную жизнь?",
    options: [
      { label: "Почти никак", value: "none" },
      { label: "Немного влияет, но я справляюсь", value: "mild" },
      { label: "Иногда приходится менять планы", value: "sometimes" },
      { label: "Часто мешает учёбе, работе или отдыху", value: "often" },
      { label: "Сильно ограничивает мои обычные дела", value: "very-often" },
    ],
  },
  {
    id: "pelvic-pain",
    question: "Бывает ли у вас тазовая боль вне менструации?",
    options: [
      { label: "Нет", value: "no" },
      { label: "Иногда", value: "sometimes" },
      { label: "Часто", value: "often" },
      { label: "Почти постоянно", value: "very-often" },
    ],
  },
  {
    id: "urination",
    question: "Бывает ли боль или жжение при мочеиспускании?",
    options: [
      { label: "Нет", value: "no" },
      { label: "Иногда", value: "sometimes" },
      { label: "Часто", value: "often" },
    ],
  },
  {
    id: "bleeding",
    question: "Как бы вы описали интенсивность менструальных выделений?",
    options: [
      { label: "Умеренные, привычные для меня", value: "usual" },
      { label: "Иногда кажутся более обильными", value: "sometimes-heavy" },
      { label: "Часто бывают очень обильными", value: "heavy" },
    ],
  },
  {
    id: "fatigue",
    question: "Испытываете ли вы выраженную усталость?",
    options: [
      { label: "Нет или редко", value: "rarely" },
      { label: "Иногда", value: "sometimes" },
      { label: "Часто", value: "often" },
      { label: "Почти постоянно", value: "very-often" },
    ],
  },
  {
    id: "family-history",
    question:
      "Диагностировали ли эндометриоз у вашей матери, сестры или другой близкой родственницы?",
    options: [
      { label: "Нет", value: "no" },
      { label: "Не знаю", value: "unknown" },
      { label: "Да", value: "yes" },
    ],
  },
  {
    id: "doctor",
    question: "Обращались ли вы когда-либо к врачу по поводу этих симптомов?",
    options: [
      { label: "Нет, я не обращалась к врачу", value: "no-doctor" },
      { label: "Да, но диагноза пока нет", value: "no-diagnosis" },
      { label: "Эндометриоз уже диагностирован", value: "diagnosed" },
      { label: "Причина симптомов установлена", value: "cause-known" },
    ],
  },
];

const symptomQuestionIds = [
  "pain",
  "daily-life",
  "pelvic-pain",
  "urination",
  "bleeding",
  "fatigue",
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Array<number | null>>(
    () => Array(questions.length).fill(null),
  );
  const [complete, setComplete] = useState(false);
  const [diaryVisible, setDiaryVisible] = useState(false);

  const question = questions[current];
  const selectedIndex = selectedOptions[current];

  const progress = Math.round(((current + 1) / questions.length) * 100);

  const answeredQuestions = useMemo(
    () =>
      questions
        .map((question, index) => ({
          ...question,
          selected: selectedOptions[index],
        }))
        .filter((question) => question.selected !== null),
    [selectedOptions],
  );

  const reportedSymptoms = useMemo(
    () =>
      answeredQuestions.filter(
        (question) =>
          symptomQuestionIds.includes(question.id) &&
          question.selected !== null &&
          question.selected > 0,
      ),
    [answeredQuestions],
  );

  const familyHistory = selectedOptions[6];
  const doctorAnswer = selectedOptions[7];

  const selectAnswer = (index: number) => {
    setSelectedOptions((previous) =>
      previous.map((option, optionIndex) =>
        optionIndex === current ? index : option,
      ),
    );
  };

  const resetQuiz = () => {
    setCurrent(0);
    setSelectedOptions(Array(questions.length).fill(null));
    setComplete(false);
    setDiaryVisible(false);
  };

  const q8Value =
    doctorAnswer === null
      ? undefined
      : questions[7].options[doctorAnswer].value;

  const q8Guidance =
    q8Value === "no-doctor"
      ? "Если симптомы беспокоят вас, можно обсудить их с медицинским специалистом. Заранее записанные наблюдения могут помочь подготовиться к разговору."
      : q8Value === "no-diagnosis"
        ? "Если симптомы сохраняются, усиливаются или мешают повседневной жизни, вы можете повторно обсудить их со специалистом."
        : q8Value === "diagnosed"
          ? "Если диагноз уже установлен, этот опрос можно использовать только как образовательный инструмент для систематизации наблюдений. Он не определяет стадию или тяжесть заболевания."
          : q8Value === "cause-known"
            ? "Если причина симптомов уже установлена, следуйте индивидуальным рекомендациям своего медицинского специалиста. Этот опрос не предназначен для дополнительной диагностики."
            : "";

  return (
    <>
      <PageMeta
        title="Пройти опрос"
        description="Восьмивопросный образовательный опрос о симптомах эндометриоза. Не является диагностическим инструментом."
      />

      <PageIntro
        eyebrow="Образовательный опрос"
        title="Обратите внимание на своё самочувствие"
        text="Этот опрос поможет систематизировать наблюдения о симптомах и подготовиться к разговору с медицинским специалистом. Он не ставит диагноз и не определяет вероятность заболевания."
        accent="mint"
      />

      <section className="mx-auto max-w-[900px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="rounded-[30px] border border-[#D9829A]/35 bg-[#F7DDE5] p-5 text-sm leading-7 text-[#30404A] sm:p-6">
          <div className="flex gap-3">
            <CircleHelp className="mt-1 shrink-0 text-[#B85C76]" size={20} />
            <p>
              <strong>Важно:</strong> эндометриоз нельзя определить по этому
              опросу. У перечисленных симптомов могут быть разные причины, а
              отсутствие отмеченных проявлений не исключает заболевание.
            </p>
          </div>
        </div>

        {!complete ? (
          <div className="mt-7 rounded-[32px] border border-[#30404A]/10 bg-white/80 p-6 shadow-[0_18px_50px_rgba(48,64,74,.06)] sm:p-10">
            <div className="flex items-center justify-between gap-4 text-sm font-extrabold text-[#30404A]">
              <span>
                Вопрос {current + 1} из {questions.length}
              </span>
              <span>{progress}%</span>
            </div>

            <div
              className="mt-4 h-2 overflow-hidden rounded-full bg-[#F1EEFA]"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Прогресс: ${progress}%`}
            >
              <div
                className="h-full rounded-full bg-[#8FB7A1] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <h2 className="display-font mt-10 text-3xl leading-tight text-[#30404A] sm:text-4xl">
              {question.question}
            </h2>

            <div className="mt-7 grid gap-3">
              {question.options.map((option, optionIndex) => {
                const selected = selectedIndex === optionIndex;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => selectAnswer(optionIndex)}
                    className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-4 text-left text-sm font-bold transition-colors ${
                      selected
                        ? "border-[#8FB7A1] bg-[#F1EEFA] text-[#30404A]"
                        : "border-[#30404A]/10 bg-[#FAFAFC] text-[#607482] hover:border-[#B8D4C2] hover:bg-[#F1EEFA]"
                    }`}
                    aria-pressed={selected}
                  >
                    <span>{option.label}</span>

                    {selected && (
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#8FB7A1] text-white">
                        <Check size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCurrent((value) => Math.max(0, value - 1))}
                disabled={current === 0}
                className="inline-flex items-center gap-2 rounded-full border border-[#30404A]/15 px-5 py-3 text-sm font-extrabold text-[#30404A] transition-colors hover:bg-[#F1EEFA] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft size={16} />
                Назад
              </button>

              <button
                type="button"
                onClick={() =>
                  current === questions.length - 1
                    ? setComplete(true)
                    : setCurrent((value) => value + 1)
                }
                disabled={selectedIndex === null || selectedIndex === undefined}
                className="inline-flex items-center gap-2 rounded-full bg-[#8FB7A1] px-6 py-3 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {current === questions.length - 1
                  ? "Посмотреть ответы"
                  : "Далее"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-7 rounded-[32px] border border-[#30404A]/10 bg-white/80 p-6 shadow-[0_18px_50px_rgba(48,64,74,.06)] sm:p-10">
            <p className="eyebrow">Завершение опроса</p>

            <h2 className="display-font mt-3 max-w-2xl text-4xl leading-tight text-[#30404A] sm:text-5xl">
              Ваши ответы: на что стоит обратить внимание
            </h2>

            <p className="mt-6 text-base leading-8 text-[#607482]">
              Вы завершили образовательный опрос. Ниже собраны ваши ответы. Они
              помогут систематизировать наблюдения и при необходимости обсудить
              их с медицинским специалистом.
            </p>

            <div className="mt-8 rounded-[24px] bg-[#F1EEFA] p-5 sm:p-6">
              <h3 className="text-sm font-extrabold text-[#30404A]">
                Отмеченные симптомы
              </h3>

              {reportedSymptoms.length > 0 ? (
                <ul className="mt-4 grid gap-3">
                  {reportedSymptoms.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3 text-sm leading-6 text-[#607482]"
                    >
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-[#8FB7A1]" />
                      <span>
                        <strong className="text-[#30404A]">
                          {item.question}
                        </strong>
                        <br />
                        {item.options[item.selected!].label}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-7 text-[#607482]">
                  В ответах не отмечены перечисленные симптомы или их выраженные
                  проявления. Это не исключает эндометриоз и не заменяет
                  медицинскую оценку.
                </p>
              )}
            </div>

            <div className="mt-6 rounded-[24px] border border-[#30404A]/10 bg-white p-5 sm:p-6">
              <h3 className="text-sm font-extrabold text-[#30404A]">
                Семейная история
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#607482]">
                {familyHistory === null
                  ? "Ответ не указан."
                  : questions[6].options[familyHistory].label}
              </p>
              <p className="mt-3 text-xs leading-6 text-[#607482]">
                Семейная история может иметь значение при оценке факторов,
                связанных с эндометриозом, но сама по себе не подтверждает
                наличие заболевания.
              </p>
            </div>

            <div className="mt-6 rounded-[24px] border border-[#30404A]/10 bg-white p-5 sm:p-6">
              <h3 className="text-sm font-extrabold text-[#30404A]">
                Обращение к врачу
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#607482]">
                {doctorAnswer === null
                  ? "Ответ не указан."
                  : questions[7].options[doctorAnswer].label}
              </p>
            </div>

            {q8Guidance && (
              <div className="mt-6 rounded-[22px] border border-[#B8D4C2] bg-[#F7F9F5] p-5 text-sm leading-7 text-[#607482]">
                {q8Guidance}
              </div>
            )}

            <div className="mt-8 rounded-[22px] bg-[#E8F0E9] p-5">
              <p className="text-sm font-extrabold text-[#30404A]">
                Что важно помнить
              </p>
              <p className="mt-2 text-sm leading-7 text-[#607482]">
                Не нужно самостоятельно ставить себе диагноз. Если боль или
                другие симптомы сохраняются, усиливаются либо мешают учёбе, сну
                и обычным делам, обсудите их с медицинским специалистом. У
                симптомов могут быть разные причины, и важно разобраться в них.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/preparation"
                className="rounded-full bg-[#8FB7A1] px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#789F89]"
              >
                Как подготовиться к врачу
              </Link>

              <Link
                href="/diagnosis"
                className="rounded-full border border-[#30404A]/15 px-5 py-3 text-sm font-extrabold text-[#30404A] transition-colors hover:bg-[#F1EEFA]"
              >
                Узнать о диагностике
              </Link>

              <button
                type="button"
                onClick={() => setDiaryVisible((visible) => !visible)}
                className="rounded-full border border-[#30404A]/15 px-5 py-3 text-sm font-extrabold text-[#30404A] transition-colors hover:bg-[#F7DDE5]"
              >
                {diaryVisible ? "Скрыть дневник" : "Вести дневник симптомов"}
              </button>
            </div>

            {diaryVisible && (
              <div className="mt-6 rounded-[24px] border border-[#B8D4C2] bg-[#F7F9F5] p-5 text-sm leading-7 text-[#607482]">
                <h3 className="font-extrabold text-[#30404A]">
                  Что можно записывать
                </h3>
                <ul className="mt-3 grid gap-2">
                  <li>Дата и продолжительность симптома.</li>
                  <li>Характер и интенсивность боли.</li>
                  <li>Связь симптомов с менструальным циклом.</li>
                  <li>Влияние симптомов на учёбу, сон и отдых.</li>
                  <li>Вопросы, которые хочется задать врачу.</li>
                </ul>
                <p className="mt-3">
                  Дневник необязателен и не должен откладывать обращение за
                  медицинской помощью.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={resetQuiz}
              className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A] underline decoration-[#8FB7A1] decoration-2 underline-offset-4"
            >
              <RotateCcw size={15} />
              Пройти ещё раз
            </button>
          </div>
        )}
      </section>
    </>
  );
}
