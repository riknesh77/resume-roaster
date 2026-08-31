export default function FeedbackCard({ title, items, tone = 'neutral' }) {
  const accents = { good: 'bg-lime', bad: 'bg-coral', neutral: 'bg-ink' };
  return (
    <section className="card p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <span className={`h-3 w-3 rounded-full ${accents[tone]}`} />
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 leading-7 text-ink/75">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />{item}
          </li>
        ))}
      </ul>
    </section>
  );
}
