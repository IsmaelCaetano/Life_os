import Card from "../components/common/Card";
import KpiCard from "../components/dashboard/KpiCard";
import WeeklyTrendChart from "../charts/WeeklyTrendChart";
import AreaTimeChart from "../charts/AreaTimeChart";
import { useLifeStore } from "../store/useLifeStore";
import { useLifeInsights } from "../hooks/useLifeInsights";
import {
  buildWeeklyTrend,
  calculateConsistencyScore,
  calculateWeeklyCompletionRate,
  getTimeSpentPerArea,
  isWithinDays
} from "../utils/calculations";

const WeeklyReviewPage = () => {
  const tasks = useLifeStore((state) => state.tasks);
  const goals = useLifeStore((state) => state.goals);
  const routines = useLifeStore((state) => state.routines);
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const timeLogs = useLifeStore((state) => state.timeLogs);
  const insights = useLifeInsights();

  const completedThisWeek = tasks.filter(
    (task) => task.status === "done" && isWithinDays(task.completedAt || task.dueDate, 7)
  ).length;
  const weeklyRate = calculateWeeklyCompletionRate(tasks);
  const consistency = calculateConsistencyScore(tasks);
  const streak = Math.max(...routines.map((routine) => routine.streak), 0);
  const trend = buildWeeklyTrend(tasks, 7);
  const timeData = getTimeSpentPerArea(timeLogs, lifeAreas, 7);
  const goalsProgressAvg = Math.round(
    goals.reduce((sum, goal) => sum + (goal.currentValue / (goal.targetValue || 1)) * 100, 0) / (goals.length || 1)
  );

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Tarefas Concluidas" value={completedThisWeek} hint="Ultimos 7 dias" accent="from-emerald-500 to-sky-500" />
        <KpiCard label="Pontuacao de Produtividade" value={`${weeklyRate}%`} hint="Taxa semanal de conclusao" accent="from-sky-500 to-indigo-500" />
        <KpiCard label="Consistencia" value={`${consistency}%`} hint="Ritmo de execucao" accent="from-orange-500 to-rose-500" />
        <KpiCard label="Melhor Sequencia" value={`${streak}d`} hint="Maior rotina ativa" accent="from-cyan-500 to-teal-500" />
        <KpiCard label="Progresso de Metas" value={`${goalsProgressAvg}%`} hint="Media das metas" accent="from-indigo-500 to-cyan-500" />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card title="Tendencia Semanal de Execucao" subtitle="Como sua conclusao evoluiu na semana">
          <WeeklyTrendChart data={trend} />
        </Card>
        <Card title="Distribuicao de Tempo" subtitle="Onde sua semana foi investida">
          <AreaTimeChart data={timeData} />
        </Card>
      </section>

      <Card title="Sugestoes Inteligentes" subtitle="O que melhorar na proxima semana">
        <div className="grid gap-3 md:grid-cols-2">
          {insights.map((insight) => (
            <div key={insight} className="rounded-xl bg-slate-100/80 p-4 text-sm dark:bg-slate-800/70">
              {insight}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default WeeklyReviewPage;
