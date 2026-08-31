import Head from 'next/head';
import Link from 'next/link';
import { signIn, useSession } from 'next-auth/react';
import Header from '../components/Header';

export default function Home() {
  const { data: session } = useSession();
  return (
    <><Head><title>AI Resume Roaster</title><meta name="description" content="Get useful, witty AI feedback on your resume." /></Head><Header />
      <main>
        <section className="mx-auto grid min-h-[72vh] max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full bg-lime px-4 py-2 text-sm font-bold">Constructive feedback. Lightly toasted.</span>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">Your resume called. It wants an upgrade.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/65">Upload a PDF and get a clear score, honest feedback, practical fixes, and stronger bullet points—without the corporate fog.</p>
            {session ? <Link href="/upload" className="btn-primary mt-8">Roast my resume <span className="ml-2">→</span></Link>
              : <button onClick={() => signIn('google', { callbackUrl: '/upload' })} className="btn-primary mt-8">Sign in with Google <span className="ml-2">→</span></button>}
            <p className="mt-4 text-sm text-ink/45">PDF only · 5 MB max · your results stay in your account</p>
          </div>
          <div className="relative">
            <div className="card rotate-2 p-7 sm:p-10">
              <div className="flex items-center justify-between"><p className="font-bold">Resume checkup</p><span className="rounded-full bg-lime px-3 py-1 text-sm font-black">78/100</span></div>
              <div className="my-8 space-y-3"><div className="h-3 w-2/3 rounded bg-ink/15" /><div className="h-3 rounded bg-ink/10" /><div className="h-3 w-5/6 rounded bg-ink/10" /></div>
              <div className="rounded-2xl bg-coral/15 p-5"><p className="text-xs font-bold uppercase tracking-widest text-coral">The roast</p><p className="mt-2 font-semibold leading-6">Your “results-driven professional” has driven straight into rush-hour traffic.</p></div>
              <div className="mt-5 rounded-2xl bg-lime/30 p-5"><p className="text-xs font-bold uppercase tracking-widest">The fix</p><p className="mt-2 leading-6 text-ink/70">Replace generic claims with specific outcomes and evidence.</p></div>
            </div>
          </div>
        </section>
        <section className="border-y border-ink/10 bg-white"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">{[['1','Upload','Choose your PDF resume.'],['2','Get roasted','AI reviews the writing and impact.'],['3','Improve','Apply specific fixes and rewrites.']].map(([n,t,d]) => <div key={n} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-bold text-white">{n}</span><div><h2 className="font-bold">{t}</h2><p className="mt-1 text-sm text-ink/55">{d}</p></div></div>)}</div></section>
      </main>
    </>
  );
}
