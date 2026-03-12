import { useState } from "react";
import { Check, PlusCircle, Trash2 } from "lucide-react";
import Card from "../components/common/Card";
import { TIME_SLOTS } from "../utils/constants";
import { useLifeStore } from "../store/useLifeStore";

const todayKey = new Date().toISOString().slice(0, 10);

const RoutinesPage = () => {
  const routines = useLifeStore((state) => state.routines);
  const routineCompletions = useLifeStore((state) => state.routineCompletions);
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const addRoutine = useLifeStore((state) => state.addRoutine);
  const completeRoutine = useLifeStore((state) => state.completeRoutine);
  const removeRoutine = useLifeStore((state) => state.removeRoutine);

  const [form, setForm] = useState({
    name: "",
    areaId: "health",
    timeOfDay: "morning",
    tasksText: "",
    estimatedDuration: 30,
    recurrence: "daily"
  });

  const areaMap = lifeAreas.reduce((acc, area) => ({ ...acc, [area.id]: area }), {});

  const onCreateRoutine = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    addRoutine({
      name: form.name.trim(),
      areaId: form.areaId,
      timeOfDay: form.timeOfDay,
      tasks: form.tasksText
        .split(",")
        .map((task) => task.trim())
        .filter(Boolean),
      estimatedDuration: Number(form.estimatedDuration),
      recurrence: form.recurrence
    });
    setForm((prev) => ({ ...prev, name: "", tasksText: "" }));
  };

  return (
    <div className="space-y-6">
      <Card title="Sistema de Rotinas" subtitle="Crie acoes repetiveis para construir disciplina">
        <form onSubmit={onCreateRoutine} className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
          <label className="xl:col-span-2">
            <span className="muted mb-1 block">Nome da rotina</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Nome da rotina"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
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
            <span className="muted mb-1 block">Periodo do dia</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={form.timeOfDay}
              onChange={(event) => setForm((prev) => ({ ...prev, timeOfDay: event.target.value }))}
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot.id} value={slot.id}>
                  {slot.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="muted mb-1 block">Duracao estimada (min)</span>
            <input
              type="number"
              min="5"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={form.estimatedDuration}
              onChange={(event) => setForm((prev) => ({ ...prev, estimatedDuration: Number(event.target.value) }))}
            />
          </label>

          <label>
            <span className="muted mb-1 block">Recorrencia</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={form.recurrence}
              onChange={(event) => setForm((prev) => ({ ...prev, recurrence: event.target.value }))}
            >
              <option value="daily">Diaria</option>
              <option value="weekly">Semanal</option>
            </select>
          </label>

          <label className="xl:col-span-5">
            <span className="muted mb-1 block">Lista de tarefas</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Tarefas da rotina (separadas por virgula)"
              value={form.tasksText}
              onChange={(event) => setForm((prev) => ({ ...prev, tasksText: event.target.value }))}
            />
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900"
            >
              <PlusCircle size={16} />
              Criar Rotina
            </button>
          </div>
        </form>
      </Card>

      <Card title="Rotinas Ativas" subtitle="Blocos de execucao diaria e semanal">
        <div className="grid gap-4 md:grid-cols-2">
          {routines.map((routine) => {
            const isDoneToday = Boolean(routineCompletions[todayKey]?.[routine.id]);
            return (
              <article key={routine.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{routine.name}</p>
                    <p className="muted">{areaMap[routine.areaId]?.name} - {routine.timeOfDay}</p>
                  </div>
                  <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300">
                    {routine.streak} sequencia
                  </span>
                </div>

                <ul className="mb-4 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                  {(Array.isArray(routine.tasks) ? routine.tasks : []).map((task) => (
                    <li key={task}>- {task}</li>
                  ))}
                </ul>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isDoneToday}
                    onClick={() => completeRoutine(routine.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
                  >
                    <Check size={14} />
                    {isDoneToday ? "Concluida hoje" : "Marcar concluida"}
                  </button>

                  <button
                    type="button"
                    onClick={() => removeRoutine(routine.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-medium text-white hover:bg-rose-500"
                  >
                    <Trash2 size={12} />
                    Excluir
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default RoutinesPage;
