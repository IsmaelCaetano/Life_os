const LifeScoreRing = ({ score }) => {
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" aria-label={`Pontuacao de vida: ${score}`}>
      <svg width="180" height="180" className="-rotate-90">
        <circle cx="90" cy="90" r={radius} stroke="currentColor" strokeWidth="14" className="text-slate-200 dark:text-slate-700" fill="none" />
        <circle
          cx="90"
          cy="90"
          r={radius}
          stroke="url(#life-score-gradient)"
          strokeWidth="14"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="life-score-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <p className="text-4xl font-bold leading-none text-slate-900 dark:text-slate-50">{score}</p>
      </div>
    </div>
  );
};

export default LifeScoreRing;
