import { ArrowUpRight, BarChart3 } from "lucide-react";

export function EvidenceSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="evidence"
      className={`${
        compact
          ? "mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24"
          : "border-y border-[#30404A]/10 bg-[#F1EEFA]/55 px-5 py-16 sm:px-8 sm:py-24"
      }`}
    >
      <div className={`${compact ? "" : "mx-auto max-w-[1240px]"}`}>
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="grid size-14 place-items-center rounded-[20px] bg-[#C9C1E8] text-[#30404A]">
              <BarChart3 size={25} />
            </span>

            <p className="eyebrow mt-7">Данные ВОЗ</p>

            <h2 className="display-font mt-3 text-4xl leading-tight text-[#30404A] sm:text-5xl">
              Эндометриоз в цифрах
            </h2>
          </div>

          <div className="rounded-[30px] border border-[#8FB7A1]/35 bg-white p-7 shadow-[0_18px_50px_rgba(48,64,74,.06)] sm:p-10">
            <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
              <span className="display-font text-7xl text-[#8FB7A1] sm:text-8xl">
                Около 10%
              </span>

              <span className="max-w-[230px] pb-2 text-sm leading-6 text-[#607482]">
                женщин репродуктивного возраста во всём мире
              </span>
            </div>

            <p className="mt-7 text-2xl font-extrabold text-[#30404A]">
              ≈ 190 миллионов человек
            </p>

            <p className="mt-2 text-sm leading-7 text-[#607482]">
              По оценке Всемирной организации здравоохранения, эндометриоз
              затрагивает около 10% женщин репродуктивного возраста во всём
              мире. Эта оценка отражает масштаб распространения заболевания, но
              не описывает индивидуальный опыт каждого человека.
            </p>

            <a
              href="https://www.who.int/news-room/fact-sheets/detail/endometriosis"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A] underline decoration-[#8FB7A1] decoration-2 underline-offset-4 hover:text-[#8FB7A1]"
            >
              Источник: World Health Organization (WHO), Endometriosis, 15
              October 2025
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-10 rounded-[28px] border border-[#30404A]/10 bg-white/75 p-7 sm:p-9">
          <h3 className="display-font text-3xl text-[#30404A]">
            Что важно понимать
          </h3>

          <ul className="mt-6 grid gap-3 text-sm leading-7 text-[#607482] sm:grid-cols-2">
            {[
              "Эндометриоз является распространённым хроническим заболеванием.",
              "Симптомы и их выраженность могут значительно различаться.",
              "Заболевание может проявляться уже с первой менструации, в том числе в подростковом возрасте.",
              "Эндометриоз может влиять на повседневную жизнь, учёбу и качество жизни.",
              "Диагностика может быть затруднена и занимать продолжительное время.",
              "По оценке ВОЗ, среднее время до постановки диагноза составляет 4–12 лет.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-[#8FB7A1]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
