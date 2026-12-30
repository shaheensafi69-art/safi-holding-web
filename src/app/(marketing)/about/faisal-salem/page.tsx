import Image from 'next/image';
import Link from 'next/link';

export default function FaisalSalemProfile() {
  return <main className="min-h-screen bg-[#030305] px-6 py-24 text-white"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[360px_1fr]"><div className="relative aspect-[4/5] overflow-hidden rounded-3xl"><Image src="/faisal-salem.webp" alt="Faisal Salem" fill priority className="object-cover" /></div><section><p className="font-bold uppercase tracking-widest text-violet-300">SafiPay · Legal Affairs</p><h1 className="mt-4 text-5xl font-black">Faisal Salem</h1><h2 className="mt-4 text-xl text-violet-200">Head of Legal Affairs &amp; Legal Counsel</h2><p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">Faisal Salem leads SafiPay legal affairs and advises on corporate governance, commercial agreements, and legal risk across the Safi ecosystem.</p><a className="mt-6 inline-block text-violet-200 underline" href="mailto:legal@safipay.net">legal@safipay.net</a><Link className="mt-10 block text-violet-200" href="/about">← Back to leadership</Link></section></div></main>;
}
