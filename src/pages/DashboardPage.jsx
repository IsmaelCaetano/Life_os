import Card from "../components/common/Card";
import KpiCard from "../components/dashboard/KpiCard";
import LevelProgress from "../components/dashboard/LevelProgress";
import LifeScoreRing from "../components/dashboard/LifeScoreRing";
import InsightList from "../components/dashboard/InsightList";
import AreaWorkspaceCard from "../components/dashboard/AreaWorkspaceCard";
import AreaTimeChart from "../charts/AreaTimeChart";
import WeeklyTrendChart from "../charts/WeeklyTrendChart";
import {
  buildWeeklyTrend,
  calculateBalanceScores,
  calculateConsistencyScore,
  calculateDailyProductivity,
  calculateGoalProgress,
  calculateLifeScore,
  calculateXpLevel,
  calculateWeeklyCompletionRate,
  getTimeSpentPerArea,
  isWithinDays
} from "../utils/calculations";
import { useLifeStore } from "../store/useLifeStore";
import { useLifeInsights } from "../hooks/useLifeInsights";

const DashboardPage = () => {
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const tasks = useLifeStore((state) => state.tasks);
  const routines = useLifeStore((state) => state.routines);
  const goals = useLifeStore((state) => state.goals);
  const timeLogs = useLifeStore((state) => state.timeLogs);
  const userProfile = useLifeStore((state) => state.userProfile);
  const levelInfo = calculateXpLevel(userProfile.xp);

  const dailyProductivity = calculateDailyProductivity(tasks);
  const weeklyCompletion = calculateWeeklyCompletionRate(tasks);
  const consistency = calculateConsistencyScore(tasks);
  const areaTimeData = getTimeSpentPerArea(timeLogs, lifeAreas, 7);
  const weeklyTrend = buildWeeklyTrend(tasks, 7);
  const balanceScores = calculateBalanceScores({ lifeAreas, tasks, timeLogs, goals });
  const goalProgress = calculateGoalProgress(goals);
  const goalProgressAvg =
    Math.round(goalProgress.reduce((sum, goal) => sum + goal.progressPercent, 0) / (goalProgress.length || 1)) || 0;
  const healthScore = balanceScores.find((entry) => entry.areaId === "health")?.score || 0;
  const learningScore = balanceScores.find((entry) => entry.areaId === "learning")?.score || 0;
  const balanceAvg = Math.round(balanceScores.reduce((sum, area) => sum + area.score, 0) / (balanceScores.length || 1));
  const lifeScore = calculateLifeScore({
    health: healthScore,
    productivity: dailyProductivity,
    learning: learningScore,
    consistency,
    balance: balanceAvg
  });
  const insights = useLifeInsights();

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Produtividade Diaria" value={`${dailyProductivity}%`} hint="Tarefas concluidas hoje" accent="from-sky-500 to-indigo-500" />
        <KpiCard label="Conclusao Semanal" value={`${weeklyCompletion}%`} hint="Ultimos 7 dias" accent="from-emerald-500 to-cyan-500" />
        <KpiCard label="Pontuacao de Consistencia" value={`${consistency}%`} hint="Estabilidade de execucao" accent="from-orange-500 to-rose-500" />
        <KpiCard label="Progresso de Metas" value={`${goalProgressAvg}%`} hint="Media de todas as metas" accent="from-indigo-500 to-cyan-500" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card title="Tendencia Semanal de Produtividade" subtitle="Planejado versus concluido">
          <WeeklyTrendChart data={weeklyTrend} />
        </Card>
        <Card title="Pontuacao de Vida" subtitle="Resultado geral das dimensoes principais">
          <div className="relative mb-4 flex justify-center">
            <LifeScoreRing score={lifeScore} />
          </div>
          <LevelProgress xp={userProfile.xp} levelInfo={levelInfo} />
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card title="Tempo por Area de Vida" subtitle="Horas registradas nos ultimos 7 dias">
          <AreaTimeChart data={areaTimeData} />
        </Card>
        <Card title="Insights de IA Pessoal" subtitle="Observacoes automaticas do seu comportamento">
          <InsightList insights={insights} />
        </Card>
      </section>

      <section className="app-card">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="app-title text-lg">Workspace por Area de Vida</h3>
          <p className="muted">Tarefas, foco e pontuacao por area</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {lifeAreas.map((area) => {
            const areaTasks = tasks.filter((task) => task.areaId === area.id && isWithinDays(task.dueDate, 7));
            const completed = areaTasks.filter((task) => task.status === "done").length;
            const score = balanceScores.find((entry) => entry.areaId === area.id)?.score || 0;
            return (
              <AreaWorkspaceCard
                key={area.id}
                area={area}
                total={areaTasks.length}
                completed={completed}
                score={score}
              />
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Sequencias de Habitos" subtitle="Consistencia atual das rotinas">
          <div className="space-y-3">
            {routines.map((routine) => (
              <div key={routine.id} className="flex items-center justify-between rounded-xl bg-slate-100/70 px-3 py-2 dark:bg-slate-800/70">
                <p className="font-medium">{routine.name}</p>
                <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
                  {routine.streak} dias seguidos
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Resumo de Metas" subtitle="Progresso das metas ativas">
          <div className="space-y-4">
            {goalProgress.map((goal) => (
              <div key={goal.id}>
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-medium">{goal.title}</p>
                  <p className="text-xs text-slate-500">{goal.progressPercent}%</p>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                    style={{ width: `${goal.progressPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
};

export default DashboardPage;
