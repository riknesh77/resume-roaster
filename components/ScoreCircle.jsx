export default function ScoreCircle({ score }) {
  const color = score >= 80 ? '#65a30d' : score >= 60 ? '#d97706' : '#e25540';
  return (
    <div
      className="grid h-40 w-40 place-items-center rounded-full p-3"
      style={{ background: `conic-gradient(${color} ${score * 3.6}deg, #e8e6dd 0deg)` }}
      aria-label={`Resume score: ${score} out of 100`}
    >
      <div className="grid h-full w-full place-items-center rounded-full bg-white text-center">
        <div><span className="block text-5xl font-black">{score}</span><span className="text-sm text-ink/55">out of 100</span></div>
      </div>
    </div>
  );
}
