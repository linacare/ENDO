import { Link } from 'wouter';
import { AppointmentGuide } from '@/components/additional-education';

export default function Preparation() {
  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24">
      <div className="mb-8">
        <p className="eyebrow">Практическая информация</p>
        <h1 className="display-font mt-3 text-4xl text-[#30404A] sm:text-5xl">
          Как подготовиться к врачу?
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[#607482]">
          Консультация специалиста может вызывать вопросы и волнение.
          Здесь собраны простые рекомендации, которые помогут заранее
          подготовиться к разговору о своём самочувствии.
        </p>
      </div>

      <AppointmentGuide />

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/diagnosis"
          className="inline-flex items-center rounded-full border border-[#30404A]/15 px-5 py-3 text-sm font-bold text-[#30404A] transition hover:bg-[#F1EEFA]"
        >
          ← Вернуться к диагностике
        </Link>
        <Link
          href="/quiz"
          className="inline-flex items-center rounded-full bg-[#30404A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#527A63]"
        >
          Перейти к опросу →
        </Link>
      </div>
    </main>
  );
}