import { useMemo } from "react";
import { useLifeStore } from "../store/useLifeStore";
import { buildWeeklyTrend, getTimeSpentPerArea } from "../utils/calculations";

export const useLifeInsights = () => {
  const tasks = useLifeStore((state) => state.tasks);
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const timeLogs = useLifeStore((state) => state.timeLogs);

  return useMemo(() => {
    const trend = buildWeeklyTrend(tasks, 7);
    const areaTime = getTimeSpentPerArea(timeLogs, lifeAreas, 7);

    const morningDone = tasks.filter((task) => task.timeOfDay === "morning" && task.status === "done").length;
    const eveningDone = tasks.filter((task) => task.timeOfDay === "evening" && task.status === "done").length;
    const weakestArea = [...areaTime].sort((a, b) => a.minutes - b.minutes)[0];
    const strongestDay = [...trend].sort((a, b) => b.productivity - a.productivity)[0];

    const insights = [];
    if (morningDone >= eveningDone) {
      insights.push("Voce conclui mais tarefas pela manha. Priorize tarefas de alto valor cedo.");
    } else {
      insights.push("Sua execucao noturna esta forte. Reserve a manha para planejamento e foco.");
    }

    if (weakestArea) {
      insights.push(`Voce dedicou pouco tempo para ${weakestArea.areaName.toLowerCase()} nesta semana.`);
    }

    if (strongestDay) {
      insights.push(`Seu pico de produtividade foi em ${strongestDay.date}.`);
    }

    return insights;
  }, [tasks, lifeAreas, timeLogs]);
};
