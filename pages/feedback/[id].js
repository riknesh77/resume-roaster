import Head from 'next/head';
import Link from 'next/link';
import { getServerSession } from 'next-auth/next';
import FeedbackCard from '../../components/FeedbackCard';
import Header from '../../components/Header';
import ScoreCircle from '../../components/ScoreCircle';
import { authOptions } from '../../lib/auth';
import { prisma } from '../../lib/db';

export default function FeedbackPage({ analysis }) {
  return (
    <><Head><title>Your resume feedback · AI Resume Roaster</title></Head><Header />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-ink/45">Analysis complete</p><h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Here’s the honest truth.</h1><p className="mt-3 text-sm text-ink/50">{analysis.fileName} · {analysis.createdAt}</p></div>
          <Link href="/upload" className="btn-secondary">Roast another resume</Link>
        </div>
        <section className="card mb-7 grid items-center gap-8 overflow-hidden p-7 sm:p-10 md:grid-cols-[auto_1fr]">
          <ScoreCircle score={analysis.score} />
          <div><p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-coral">The roast</p><blockquote className="text-2xl font-bold leading-snug sm:text-3xl">“{analysis.roast}”</blockquote></div>
        </section>
        <div className="grid gap-7 md:grid-cols-2"><FeedbackCard title="What works" items={analysis.strengths} tone="good" /><FeedbackCard title="What needs work" items={analysis.weaknesses} tone="bad" /></div>
        <div className="mt-7"><FeedbackCard title="Your action plan" items={analysis.improvements} /></div>
        <section className="card mt-7 p-6 sm:p-8"><div className="mb-6"><p className="text-sm font-bold uppercase tracking-[0.18em] text-ink/45">Before → After</p><h2 className="mt-2 text-2xl font-black">Stronger bullet points</h2></div>
          {analysis.rewrites.length ? <div className="space-y-5">{analysis.rewrites.map((rewrite, index) => <article key={index} className="grid gap-4 rounded-2xl border border-ink/10 p-5 md:grid-cols-2"><div><span className="text-xs font-bold uppercase tracking-widest text-coral">Original</span><p className="mt-2 leading-7 text-ink/55">{rewrite.original}</p></div><div><span className="text-xs font-bold uppercase tracking-widest text-green-700">Improved</span><p className="mt-2 font-medium leading-7">{rewrite.improved}</p></div></article>)}</div>
            : <p className="rounded-2xl bg-cream p-5 text-ink/60">No bullet could be safely rewritten without inventing details.</p>}
        </section>
      </main>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);
  if (!session?.user?.id) return { redirect: { destination: '/', permanent: false } };
  const analysis = await prisma.resumeAnalysis.findFirst({
    where: { id: context.params.id, userId: session.user.id },
    select: {
      id: true,
      fileName: true,
      score: true,
      roast: true,
      strengths: true,
      weaknesses: true,
      improvements: true,
      rewrites: true,
      createdAt: true,
    },
  });
  if (!analysis) return { notFound: true };
  return { props: { session, analysis: { ...analysis, createdAt: analysis.createdAt.toLocaleDateString('en-US', { dateStyle: 'medium' }) } } };
}
