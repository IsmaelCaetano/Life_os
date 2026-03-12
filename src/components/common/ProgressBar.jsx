const ProgressBar = ({ value, className = "" }) => (
  <div className={`h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 ${className}`}>
    <div
      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all"
      style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
    />
  </div>
);

export default ProgressBar;
