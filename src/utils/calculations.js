import { LEVELS } from "./constants";

const toDateKey = (dateValue) => {
  const date = new Date(dateValue);
  return date.toISOString().slice(0, 10);
};

export const clamp = (value, min = 0, max = 100) => Math.max(min, Math.min(max, value));

export const isWithinDays = (dateValue, days) => {
  const date = new Date(dateValue);
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - (days - 1));
  start.setHours(0, 0, 0, 0);
  return date >= start && date <= now;
};

export const calculateDailyProductivity = (tasks, date = new Date()) => {
  const key = toDateKey(date);
  const planned = tasks.filter((task) => task.dueDate === key || task.timeOfDay);
  if (!planned.length) return 0;
  const done = planned.filter(
    (task) => task.status === "done" && (!task.completedAt || toDateKey(task.completedAt) === key)
  );
  return Math.round((done.length / planned.length) * 100);
};

export const calculateWeeklyCompletionRate = (tasks) => {
  const weeklyTasks = tasks.filter((task) => isWithinDays(task.dueDate, 7));
  if (!weeklyTasks.length) return 0;
  const done = weeklyTasks.filter((task) => task.status === "done");
  return Math.round((done.length / weeklyTasks.length) * 100);
};

export const getTimeSpentPerArea = (timeLogs, lifeAreas, days = 7) => {
  const totals = lifeAreas.reduce((acc, area) => ({ ...acc, [area.id]: 0 }), {});
  timeLogs
    .filter((log) => isWithinDays(log.date, days))
    .forEach((log) => {
      totals[log.areaId] = (totals[log.areaId] || 0) + log.minutes;
    });

  return lifeAreas.map((area) => ({
    areaId: area.id,
    areaName: area.name,
    color: area.color,
    minutes: totals[area.id] || 0,
    hours: Number(((totals[area.id] || 0) / 60).toFixed(1))
  }));
};

export const calculateGoalProgress = (goals) =>
  goals.map((goal) => ({
    ...goal,
    progressPercent: goal.targetValue ? clamp(Math.round((goal.currentValue / goal.targetValue) * 100)) : 0
  }));

export const buildWeeklyTrend = (tasks, days = 7) => {
  const result = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayKey = toDateKey(d);
    const planned = tasks.filter((task) => task.dueDate === dayKey).length;
    const completed = tasks.filter(
      (task) => task.dueDate === dayKey && task.status === "done"
    ).length;
    const productivity = planned ? Math.round((completed / planned) * 100) : 0;
    result.push({
      date: d.toLocaleDateString("pt-BR", { weekday: "short" }),
      planned,
      completed,
      productivity
    });
  }
  return result;
};

export const calculateConsistencyScore = (tasks, days = 14) => {
  const daily = [];
  let plannedDays = 0;
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = toDateKey(d);
    const planned = tasks.filter((task) => task.dueDate === key).length;
    if (!planned) {
      daily.push(0);
      continue;
    }
    plannedDays += 1;
    const done = tasks.filter((task) => task.dueDate === key && task.status === "done").length;
    daily.push((done / planned) * 100);
  }

  if (!plannedDays) return 0;

  const avg = daily.reduce((sum, v) => sum + v, 0) / daily.length || 0;
  const variance = daily.reduce((sum, v) => sum + (v - avg) ** 2, 0) / daily.length || 0;
  const stability = 100 - Math.sqrt(variance);
  return Math.round(clamp(stability));
};

export const calculateBalanceScores = ({ lifeAreas, tasks, timeLogs, goals }) => {
  const areaTime = getTimeSpentPerArea(timeLogs, lifeAreas, 7);
  const goalsWithProgress = calculateGoalProgress(goals);

  return lifeAreas.map((area) => {
    const areaTasks = tasks.filter((task) => task.areaId === area.id && isWithinDays(task.dueDate, 7));
    const areaDone = areaTasks.filter((task) => task.status === "done");
    const completion = areaTasks.length ? (areaDone.length / areaTasks.length) * 100 : 0;
    const areaGoalAvg = goalsWithProgress
      .filter((goal) => goal.areaId === area.id)
      .reduce((sum, goal, _, arr) => sum + goal.progressPercent / (arr.length || 1), 0);
    const timeScore = clamp(((areaTime.find((entry) => entry.areaId === area.id)?.hours || 0) / 10) * 100);
    const score = Math.round(clamp((completion * 0.45) + (areaGoalAvg * 0.35) + (timeScore * 0.2)));

    return {
      areaId: area.id,
      areaName: area.name,
      score
    };
  });
};

export const calculateLifeScore = ({
  health = 0,
  productivity = 0,
  learning = 0,
  consistency = 0,
  balance = 0
}) => Math.round((health + productivity + learning + consistency + balance) / 5);

export const calculateXpLevel = (xp) => {
  const current = [...LEVELS].reverse().find((level) => xp >= level.xp) || LEVELS[0];
  const next = LEVELS.find((level) => level.xp > xp) || null;
  const progress = next ? Math.round(((xp - current.xp) / (next.xp - current.xp)) * 100) : 100;

  return {
    currentLevel: current.id,
    levelName: current.name,
    nextLevelName: next?.name || "Legend",
    progress
  };
};
