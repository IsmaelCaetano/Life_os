import Card from "../components/common/Card";
import BalanceRadarChart from "../charts/BalanceRadarChart";
import AreaTimeChart from "../charts/AreaTimeChart";
import WeeklyTrendChart from "../charts/WeeklyTrendChart";
import { useLifeStore } from "../store/useLifeStore";
import { buildWeeklyTrend, calculateBalanceScores, getTimeSpentPerArea } from "../utils/calculations";

const LifeAnalyticsPage = () => {
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const tasks = useLifeStore((state) => state.tasks);
  const goals = useLifeStore((state) => state.goals);
  const timeLogs = useLifeStore((state) => state.timeLogs);

  const balanceData = calculateBalanceScores({ lifeAreas, tasks, timeLogs, goals });
  const timeData = getTimeSpentPerArea(timeLogs, lifeAreas, 7);
  const trend = buildWeeklyTrend(tasks, 7);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-2">
        <Card title="Analise de Equilibrio de Vida" subtitle="Distribuicao de pontos por area de vida (0-100)">
          <BalanceRadarChart data={balanceData} />
        </Card>
        <Card title="Pontuacoes por Area" subtitle="Quebra direta de pontuacao">
          <div className="space-y-3">
            {balanceData.map((area) => (
              <div key={area.areaId}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium">{area.areaName}</span>
                  <span className="text-xs text-slate-500">{area.score}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
                    style={{ width: `${area.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card title="Tempo por Area de Vida" subtitle="Horas registradas nos ultimos 7 dias">
          <AreaTimeChart data={timeData} />
        </Card>
        <Card title="Padrao de Produtividade" subtitle="Produtividade diaria e trajeto de conclusao">
          <WeeklyTrendChart data={trend} />
        </Card>
      </section>
    </div>
  );
};

export default LifeAnalyticsPage;
