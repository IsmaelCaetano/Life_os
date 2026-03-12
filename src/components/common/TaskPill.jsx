import { CheckCircle2, Circle, Clock3 } from "lucide-react";

const priorityMap = {
  low: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/40",
  medium: "text-amber-600 bg-amber-100 dark:bg-amber-900/40",
  high: "text-rose-600 bg-rose-100 dark:bg-rose-900/40"
};

const priorityLabel = {
  low: "baixa",
  medium: "media",
  high: "alta"
};

const TaskPill = ({ task, onToggle, draggable = false, onDragStart }) => (
  <div
    draggable={draggable}
    onDragStart={onDragStart}
    className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900"
  >
    <div className="flex items-start justify-between gap-2">
      <button type="button" onClick={() => onToggle(task.id)} className="mt-0.5">
        {task.status === "done" ? (
          <CheckCircle2 size={16} className="text-emerald-500" />
        ) : (
          <Circle size={16} className="text-slate-400" />
        )}
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">{task.title}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-xs ${priorityMap[task.priority]}`}>
            {priorityLabel[task.priority] || task.priority}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Clock3 size={12} />
            {task.estimatedTime}m
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default TaskPill;
