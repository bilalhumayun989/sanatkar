import Link from 'next/link';
import { ArrowLeft, BookOpen, FileText, Flag, ShieldCheck } from 'lucide-react';
import Navbar from '@/app/components/layout/Navbar';
import Footer from '@/app/components/layout/Footer';

export type InfoSection = { title: string; paragraphs?: string[]; bullets?: string[]; numbered?: string[] };
const icons = { 'Privacy Policy': ShieldCheck, 'Terms & Conditions': FileText, 'Listing Guidelines': BookOpen, 'Report an Ad / Report a User': Flag };

export default function InfoPage({ title, description, sections, intro, effectiveDate }: { title: keyof typeof icons; description: string; sections: InfoSection[]; intro?: string[]; effectiveDate?: boolean }) {
  const Icon = icons[title];
  const report = title === 'Report an Ad / Report a User';
  const guidelines = title === 'Listing Guidelines';
  const privacyPage = title === 'Privacy Policy';
  return <div className="min-h-screen bg-[#F6FBFC] text-slate-800">
    <Navbar forceSolid />
    <main className="pt-24 sm:pt-28 lg:pt-16">
      <header className="relative overflow-hidden bg-[#0e1a1f] px-4 py-9 text-white sm:px-6 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="inline-flex min-h-9 items-center gap-2 text-sm font-bold text-[#13bdc4] transition hover:text-white"><ArrowLeft size={16} /> Back to Sanatkaar</Link>
          <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-lg border border-[#13bdc4]/25 bg-white/5 text-[#13bdc4]"><Icon size={18} strokeWidth={1.8} /></div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#13bdc4]">Sanatkaar · {report ? 'Community Support' : guidelines ? 'Seller Guide' : privacyPage ? 'Your Information' : 'Platform Agreement'}</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{description}</p>
          {effectiveDate && <p className="mt-3 text-sm text-slate-400">Effective date: To be announced</p>}
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-9">
        <article className={`min-w-0 rounded-xl border bg-white p-5 sm:p-7 lg:p-9 ${report ? 'border-[#b8e3e7] border-l-4 border-l-[#09ACC9]' : guidelines ? 'border-slate-200 border-l-4 border-l-[#13bdc4]' : privacyPage ? 'border-[#c9eaf0]' : 'border-slate-200'}`}>
          {intro?.length ? <div className="mb-8 space-y-4 border-b border-slate-100 pb-7">{intro.map(p => <p key={p} className="text-sm leading-7 text-slate-600 sm:text-base">{p}</p>)}</div> : null}
          <div className="space-y-9 sm:space-y-10">{sections.map((section, index) => <section key={section.title} id={`section-${index + 1}`} className="scroll-mt-28">
            <h2 className="mb-3 flex items-start gap-3 text-lg font-extrabold leading-7 text-slate-900 sm:text-xl"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#09ACC9]/10 text-xs font-black text-[#078da5]">{String(index + 1).padStart(2, '0')}</span>{section.title}</h2>
            {section.paragraphs?.map(p => <p key={p} className="mb-3 break-words text-sm leading-7 text-slate-600 sm:text-base">{p}</p>)}
            {section.bullets?.length ? <ul className="mt-3 space-y-2.5">{section.bullets.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600 sm:text-base"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#13bdc4]" />{item}</li>)}</ul> : null}
            {section.numbered?.length ? <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-6 text-slate-600 marker:font-bold marker:text-[#0092B8] sm:text-base">{section.numbered.map(item => <li key={item} className="pl-1">{item}</li>)}</ol> : null}
          </section>)}</div>
          <div className="mt-10 border-t border-slate-100 pt-6 text-sm"><p className="text-slate-500">Questions? Contact <a href="mailto:support@sanatkar.com" className="font-bold text-[#0092B8] hover:underline">support@sanatkar.com</a></p></div>
        </article>
      </div>
    </main>
    <Footer />
  </div>;
}
