import { ArrowDown, ArrowUpRight, Factory, Handshake, Layers3, Lightbulb, Target, Telescope } from 'lucide-react';
import Navbar from '@/app/components/layout/Navbar';
import Footer from '@/app/components/layout/Footer';

const capabilities = [
  { icon: Factory, title: 'Buy and sell machinery', text: 'Discover new and used textile machinery and industrial equipment.' },
  { icon: Layers3, title: 'Showcase products', text: 'List yarn, raw materials, fabrics, dyes, chemicals, spare parts and accessories.' },
  { icon: Handshake, title: 'Build business connections', text: 'Meet potential buyers, sellers, manufacturers and suppliers.' },
];

export default function AboutPage() {
  return <div className="min-h-screen bg-[#f7f8f2] text-[#152d2c]">
    <Navbar forceSolid />
    <main className="pt-24 sm:pt-28 lg:pt-16">
      <section className="relative overflow-hidden bg-[#d9f2ec] px-5 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
        <div className="relative mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1a6b63]/15 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1a6b63]">Our story · Pakistan</span>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-[#123b38] sm:text-6xl">Bringing the textile industry <span className="text-[#07877f]">together.</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#42615e] sm:text-lg">Sanatkaar is a digital B2B marketplace designed to bring Pakistan’s textile industry closer together.</p>
            <a href="#our-work" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#123b38] px-6 text-sm font-bold text-white transition hover:bg-[#07877f]">Discover what we do <ArrowDown size={17} /></a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div><p className="text-xs font-black uppercase tracking-[0.18em] text-[#07877f]">A shared marketplace</p><h2 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">Many businesses.<br />One place to connect.</h2></div>
          <div className="space-y-4 text-base leading-8 text-[#526562] sm:text-lg"><p>We provide a platform where businesses, manufacturers, traders, machinery dealers and suppliers can connect, showcase their products and discover new business opportunities.</p><p>From textile machinery and industrial equipment to raw materials, yarn, fabrics, spare parts, dyes, chemicals and accessories, Sanatkaar brings the diverse segments of the textile supply chain together under one digital platform.</p></div>
        </div>
      </section>

      <section id="our-work" className="bg-white px-5 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[0.18em] text-[#07877f]">What we do</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Make it easier to find the right connection.</h2><p className="mt-4 text-base leading-7 text-[#667774]">We simplify how businesses discover products, find suppliers and generate business leads.</p></div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{capabilities.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-3xl border border-[#e7eeea] bg-[#fbfcf9] p-6 sm:p-7"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9f2ec] text-[#07877f]"><Icon size={23} /></span><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#667774]">{text}</p></article>)}</div>
          <p className="mt-5 rounded-2xl bg-[#f3f7f3] p-5 text-sm leading-6 text-[#526562] sm:p-6">Businesses can also create a digital profile to build their presence and showcase products to a wider audience, while discovering opportunities across different segments of the industry.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-14 sm:grid-cols-2 sm:py-20 lg:gap-6 lg:py-24">
        <article className="rounded-[2rem] bg-[#123b38] p-7 text-white sm:p-9"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#9be1d3]"><Telescope size={23} /></span><p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#9be1d3]">Our vision</p><h2 className="mt-3 text-2xl font-black leading-snug sm:text-3xl">A leading digital marketplace for Pakistan’s textile industry.</h2><p className="mt-4 text-sm leading-7 text-white/70">Making business connections more accessible, efficient and transparent.</p></article>
        <article className="rounded-[2rem] border border-[#cfe8eb] bg-[#eaf8f9] p-7 text-slate-800 sm:p-9"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#09ACC9]"><Target size={22} /></span><p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#078da5]">Our mission</p><h2 className="mt-3 text-2xl font-black leading-snug sm:text-3xl">Help businesses of every size find new opportunities.</h2><p className="mt-4 text-sm leading-7 text-slate-600">We provide an accessible digital platform to showcase offerings and connect with relevant buyers.</p></article>
      </section>

      <section className="px-5 pb-14 sm:pb-20 lg:pb-24"><div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-[#dce9e3] bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10"><div className="flex gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d9f2ec] text-[#07877f]"><Lightbulb size={23} /></span><div><h2 className="text-xl font-black sm:text-2xl">Who can join Sanatkaar?</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-[#667774]">Individuals, businesses, manufacturers, traders, suppliers and dealers interested in textile products and services can establish a digital presence and reach potential customers.</p></div></div><a href="mailto:support@sanatkar.com" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#123b38] px-5 text-sm font-bold text-white hover:bg-[#07877f]">Get in touch <ArrowUpRight size={16} /></a></div></section>
    </main>
    <Footer />
  </div>;
}
