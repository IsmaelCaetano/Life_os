import { useMemo, useState } from "react";
import { PlusCircle, Trash2, TrendingUp } from "lucide-react";
import Card from "../components/common/Card";
import ProgressBar from "../components/common/ProgressBar";
import { calculateGoalProgress } from "../utils/calculations";
import { useLifeStore } from "../store/useLifeStore";

const GoalsPage = () => {
  const goals = useLifeStore((state) => state.goals);
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const addGoal = useLifeStore((state) => state.addGoal);
  const updateGoalProgress = useLifeStore((state) => state.updateGoalProgress);
  const removeGoal = useLifeStore((state) => state.removeGoal);

  const [form, setForm] = useState({
    title: "",
    description: "",
    areaId: "health",
    targetMetric: "pontos",
    targetValue: 100
  });

  const areaMap = useMemo(
    () => lifeAreas.reduce((acc, area) => ({ ...acc, [area.id]: area }), {}),
    [lifeAreas]
  );

  const goalsWithProgress = calculateGoalProgress(goals);

  const onCreateGoal = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    addGoal({
      title: form.title.trim(),
      description: form.description.trim(),
      areaId: form.areaId,
      targetMetric: form.targetMetric.trim() || "pontos",
      targetValue: Number(form.targetValue),
      currentValue: 0,
      relatedTasks: []
    });
    setForm((prev) => ({ ...prev, title: "", description: "" }));
  };

  return (
    <div className="space-y-6">
      <Card title="Gestor de Metas" subtitle="Defina resultados e conecte execucao a progresso mensuravel">
        <form onSubmit={onCreateGoal} className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
          <label className="xl:col-span-2">
            <span className="muted mb-1 block">Titulo da meta</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Titulo da meta"
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            />
          </label>

          <label className="xl:col-span-2">
            <span className="muted mb-1 block">Descricao</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Descricao"
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            />
          </label>

          <label>
            <span className="muted mb-1 block">Area de vida</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={form.areaId}
              onChange={(event) => setForm((prev) => ({ ...prev, areaId: event.target.value }))}
            >
              {lifeAreas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="muted mb-1 block">Valor alvo</span>
            <input
              type="number"
              min="1"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={form.targetValue}
              onChange={(event) => setForm((prev) => ({ ...prev, targetValue: Number(event.target.value) }))}
            />
          </label>

          <label>
            <span className="muted mb-1 block">Metrica</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={form.targetMetric}
              onChange={(event) => setForm((prev) => ({ ...prev, targetMetric: event.target.value }))}
              placeholder="Metrica (kg, R$, horas)"
            />
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-slate-100 dark:text-slate-900"
            >
              <PlusCircle size={16} />
              Adicionar Meta
            </button>
          </div>
        </form>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {goalsWithProgress.map((goal) => (
          <Card
            key={goal.id}
            title={goal.title}
            subtitle={`${areaMap[goal.areaId]?.name || "Area"} - ${goal.currentValue} / ${goal.targetValue} ${goal.targetMetric}`}
            rightSlot={
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium dark:bg-slate-800">
                {goal.progressPercent}%
              </span>
            }
          >
            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">{goal.description}</p>
              <ProgressBar value={goal.progressPercent} />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateGoalProgress(goal.id, goal.currentValue + 5)}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-slate-100 dark:text-slate-900"
                >
                  <TrendingUp size={14} />
                  Somar +5
                </button>
                <button
                  type="button"
                  onClick={() => updateGoalProgress(goal.id, goal.currentValue + 10)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
                >
                  Somar +10
                </button>
                <button
                  type="button"
                  onClick={() => removeGoal(goal.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
                >
                  <Trash2 size={12} />
                  Excluir
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default GoalsPage;
