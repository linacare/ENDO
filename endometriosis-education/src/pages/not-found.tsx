import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { PageMeta } from '@/components/site-shell';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <PageMeta title="Страница не найдена" description="Запрошенная страница не найдена." />
      <p className="eyebrow">404</p>
      <h1 className="display-font mt-4 text-5xl text-[#30404A] sm:text-6xl">Такой страницы нет</h1>
      <p className="mt-5 text-base leading-8 text-[#607482]">Попробуйте вернуться на главную и выбрать нужный раздел из навигации.</p>
      <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8FB7A1] px-6 py-3.5 text-sm font-extrabold text-white">
        <ArrowLeft size={16} /> На главную
      </Link>
    </div>
  );
}
