import { useMemo } from "react";
import Card from "../components/common/Card";
import TaskPill from "../components/common/TaskPill";
import { TIME_SLOTS } from "../utils/constants";
import { useLifeStore } from "../store/useLifeStore";

const DailyPlannerPage = () => {
  const tasks = useLifeStore((state) => state.tasks);
  const dailyPlan = useLifeStore((state) => state.dailyPlan);
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const toggleTaskStatus = useLifeStore((state) => state.toggleTaskStatus);
  const moveTaskInPlan = useLifeStore((state) => state.moveTaskInPlan);

  const areaMap = useMemo(
    () => lifeAreas.reduce((acc, area) => ({ ...acc, [area.id]: area }), {}),
    [lifeAreas]
  );
  const taskMap = useMemo(() => tasks.reduce((acc, task) => ({ ...acc, [task.id]: task }), {}), [tasks]);

  const allPlannedIds = new Set(Object.values(dailyPlan).flat());
  const unscheduledTasks = tasks.filter((task) => task.status !== "done" && !allPlannedIds.has(task.id));

  const onDrop = (event, slot) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData("text/task-id");
    if (!taskId) return;
    moveTaskInPlan(taskId, slot);
  };

  return (
    <div className="space-y-6">
      <Card title="Plano Diario Gerado Automaticamente" subtitle="Arraste tarefas entre blocos para equilibrar seu dia">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {TIME_SLOTS.map((slot) => (
            <article
              key={slot.id}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => onDrop(event, slot.id)}
              className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-3 dark:border-slate-700 dark:bg-slate-900/60"
            >
              <div className="mb-3">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{slot.label}</p>
                <p className="muted">{slot.timeRange}</p>
              </div>
              <div className="space-y-2">
                {(dailyPlan[slot.id] || []).map((taskId) => {
                  const task = taskMap[taskId];
                  if (!task) return null;
                  const area = areaMap[task.areaId];
                  return (
                    <div key={task.id} className="space-y-1">
                      <TaskPill
                        task={task}
                        onToggle={toggleTaskStatus}
                        draggable
                        onDragStart={(event) => event.dataTransfer.setData("text/task-id", task.id)}
                      />
                      <p className="px-1 text-xs" style={{ color: area?.color }}>
                        {area?.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </Card>

      <Card title="Backlog de Tarefas" subtitle="Tarefas ainda nao alocadas em um bloco de tempo">
        {!unscheduledTasks.length ? (
          <p className="muted">Todas as tarefas ativas ja estao no seu cronograma.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {unscheduledTasks.map((task) => (
              <TaskPill
                key={task.id}
                task={task}
                onToggle={toggleTaskStatus}
                draggable
                onDragStart={(event) => event.dataTransfer.setData("text/task-id", task.id)}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default DailyPlannerPage;
