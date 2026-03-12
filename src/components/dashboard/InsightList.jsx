import { Sparkles } from "lucide-react";

const InsightList = ({ insights }) => (
  <ul className="space-y-3">
    {insights.map((insight) => (
      <li key={insight} className="flex items-start gap-3 rounded-xl bg-slate-100/70 p-3 text-sm dark:bg-slate-800/70">
        <Sparkles size={16} className="mt-0.5 text-cyan-600 dark:text-cyan-400" />
        <span>{insight}</span>
      </li>
    ))}
  </ul>
);

export default InsightList;
