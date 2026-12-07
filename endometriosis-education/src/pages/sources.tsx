import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { PageIntro, PageMeta } from "@/components/site-shell";

const sources = [
  {
    number: "01",
    organization: "World Health Organization (WHO)",
    title: "Endometriosis",
    text: "15 October 2025. Информационный материал ВОЗ о распространённости, симптомах, диагностике, лечении и влиянии эндометриоза на качество жизни.",
    href: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
  },
  {
    number: "02",
    organization: "American College of Obstetricians and Gynecologists (ACOG)",
    title: "Diagnosis of Endometriosis",
    text: "Clinical Practice Guideline No. 11. March 2026. Клинические рекомендации по обследованию и диагностике эндометриоза у взрослых и подростков. DOI: 10.1097/AOG.0000000000006181.",
    href: "https://doi.org/10.1097/AOG.0000000000006181",
  },
  {
    number: "03",
    organization:
      "Best Practice & Research Clinical Obstetrics & Gynaecology / PubMed",
    title: "Endometriosis in adolescents: A state-of-the-art review",
    text: "Anne K. Smith, Simran Bhullar, Alla Vash-Margita. 2026. Научный обзор современных представлений об эндометриозе в подростковом возрасте. DOI: 10.1016/j.bpobgyn.2026.102706. PMID: 41610736.",
    href: "https://pubmed.ncbi.nlm.nih.gov/41610736/",
  },
  {
    number: "04",
    organization:
      "European Society of Human Reproduction and Embryology (ESHRE)",
    title: "ESHRE Guideline: Endometriosis",
    text: "2022. Европейское клиническое руководство по диагностике и лечению эндометриоза. Включает отдельный раздел о диагностике и ведении подростков.",
    href: "https://www.eshre.eu/guideline/endometriosis",
  },
  {
    number: "05",
    organization: "National Institute for Health and Care Excellence (NICE)",
    title: "Endometriosis: diagnosis and management",
    text: "Guideline NG73. Клинические рекомендации по диагностике и ведению эндометриоза. Включают рекомендации по обследованию, визуализации и направлению к специалистам.",
    href: "https://www.nice.org.uk/guidance/ng73",
  },
  {
    number: "06",
    organization: "National Health Service (NHS)",
    title: "Adenomyosis",
    text: "Информационный материал о симптомах и особенностях аденомиоза. Используется в проекте для пояснения различий между аденомиозом и эндометриозом.",
    href: "https://www.nhs.uk/conditions/adenomyosis/",
  },
];

export default function Sources() {
  return (
    <>
      <PageMeta
        title="Источники"
        description="Научные публикации, клинические рекомендации и материалы медицинских организаций, использованные при подготовке проекта ENDO."
      />

      <PageIntro
        eyebrow="Научная основа"
        title="Знания должны иметь опору"
        text="В этом разделе собраны научные публикации, клинические рекомендации и информационные материалы медицинских организаций, использованные при подготовке проекта."
        accent="mint"
      />

      <section className="mx-auto max-w-[1000px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-4">
          {sources.map((source) => (
            <article
              key={source.number}
              className="group rounded-[28px] border border-[#30404A]/10 bg-white/75 p-6 transition-transform hover:-translate-y-0.5 sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-[56px_1fr_auto] sm:items-start">
                <span className="text-sm font-extrabold tracking-[.12em] text-[#8FB7A1]">
                  {source.number}
                </span>

                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[.12em] text-[#607482]">
                    {source.organization}
                  </p>

                  <h2 className="mt-3 max-w-2xl text-xl font-extrabold leading-snug text-[#30404A]">
                    {source.title}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#607482]">
                    {source.text}
                  </p>
                </div>

                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A] transition-colors hover:text-[#8FB7A1]"
                  aria-label={`Открыть источник: ${source.title}`}
                  data-testid={`link-source-${source.number}`}
                >
                  Открыть
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-[26px] border border-[#C9C1E8]/70 bg-[#F1EEFA]/70 p-6 sm:p-7">
          <div className="flex gap-4">
            <BookOpen className="mt-1 shrink-0 text-[#30404A]" size={21} />

            <div>
              <h2 className="text-sm font-extrabold text-[#30404A]">
                Как пользоваться материалами
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#607482]">
                Сначала ознакомьтесь с обзором темы, а затем переходите к
                первоисточнику, если хотите изучить вопрос глубже. Клинические
                рекомендации предназначены прежде всего для медицинских
                специалистов. Для индивидуальных медицинских вопросов обратитесь
                к квалифицированному специалисту.
              </p>

              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#30404A]"
              >
                Вернуться к обзору
                <ExternalLink size={15} />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs leading-6 text-[#607482]">
          Список источников отражает материалы, использованные при подготовке
          образовательного проекта. Наличие публикации в научной базе данных
          само по себе не означает одобрения всех её выводов медицинскими
          организациями.
        </p>
      </section>
    </>
  );
}
