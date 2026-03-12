import ProgressBar from "../common/ProgressBar";

const AreaWorkspaceCard = ({ area, completed, total, score }) => {
  const progress = total ? Math.round((completed / total) * 100) : 0;
  return (
    <article className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-semibold text-slate-900 dark:text-slate-100">{area.name}</p>
        <span
          className="rounded-full px-2 py-1 text-xs font-medium"
          style={{ backgroundColor: `${area.color}22`, color: area.color }}
        >
          {score}/100
        </span>
      </div>
      <p className="muted mb-2">
        {completed}/{total || 0} tasks done this week
      </p>
      <ProgressBar value={progress} />
    </article>
  );
};

export default AreaWorkspaceCard;
