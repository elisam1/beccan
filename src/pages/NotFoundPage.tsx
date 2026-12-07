import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page on the Beccan School website could not be found.',
    path: '/404',
    type: 'website',
  });

  return (
    <section className="py-24 bg-[#FAF9FC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 max-w-xl space-y-5">
        <p className="text-xs uppercase tracking-[0.18em] text-[#54247F] font-medium">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#30203F]">
          We could not find that page.
        </h1>
        <p className="text-base text-[#4A4052] leading-relaxed">
          Please use the main navigation above or return to the Beccan School
          homepage.
        </p>
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#54247F] text-[#FFFFFF] text-sm font-medium hover:bg-[#6B3AA0] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
      </div>
    </section>
  );
}