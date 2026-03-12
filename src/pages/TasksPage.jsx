import { useMemo, useState } from "react";
import { Funnel, PlusCircle, Trash2 } from "lucide-react";
import Card from "../components/common/Card";
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "../utils/constants";
import { useLifeStore } from "../store/useLifeStore";

const priorityWeight = {
  low: 1,
  medium: 2,
  high: 3
};

const statusLabel = {
  todo: "pendente",
  "in-progress": "em andamento",
  done: "concluida"
};

const priorityLabel = {
  low: "baixa",
  medium: "media",
  high: "alta"
};

const TasksPage = () => {
  const tasks = useLifeStore((state) => state.tasks);
  const lifeAreas = useLifeStore((state) => state.lifeAreas);
  const addTask = useLifeStore((state) => state.addTask);
  const toggleTaskStatus = useLifeStore((state) => state.toggleTaskStatus);
  const removeTask = useLifeStore((state) => state.removeTask);

  const [filters, setFilters] = useState({
    search: "",
    areaId: "all",
    status: "all",
    priority: "all",
    sortBy: "dueDate"
  });
  const [newTask, setNewTask] = useState({
    title: "",
    areaId: "work",
    priority: "medium",
    estimatedTime: 30,
    dueDate: new Date().toISOString().slice(0, 10)
  });

  const filtered = useMemo(() => {
    let output = [...tasks];
    if (filters.search) {
      const query = filters.search.toLowerCase();
      output = output.filter(
        (task) =>
          (task.title || "").toLowerCase().includes(query) ||
          (task.description || "").toLowerCase().includes(query) ||
          (Array.isArray(task.tags) ? task.tags : []).some((tag) => tag.toLowerCase().includes(query))
      );
    }
    if (filters.areaId !== "all") output = output.filter((task) => task.areaId === filters.areaId);
    if (filters.status !== "all") output = output.filter((task) => task.status === filters.status);
    if (filters.priority !== "all") output = output.filter((task) => task.priority === filters.priority);

    output.sort((a, b) => {
      if (filters.sortBy === "priority") return priorityWeight[b.priority] - priorityWeight[a.priority];
      if (filters.sortBy === "estimatedTime") return b.estimatedTime - a.estimatedTime;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
    return output;
  }, [tasks, filters]);

  const areaMap = lifeAreas.reduce((acc, area) => ({ ...acc, [area.id]: area }), {});

  const onCreateTask = (event) => {
    event.preventDefault();
    if (!newTask.title.trim()) return;
    addTask({
      ...newTask,
      title: newTask.title.trim(),
      description: "",
      tags: []
    });
    setNewTask((prev) => ({ ...prev, title: "" }));
  };

  return (
    <div className="space-y-6">
      <Card title="Gestao de Tarefas" subtitle="Filtre, priorize e execute com clareza">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
          <label className="xl:col-span-2">
            <span className="muted mb-1 block">Buscar</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Titulo, tag ou descricao"
              value={filters.search}
              onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
            />
          </label>
          <label>
            <span className="muted mb-1 block">Area</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={filters.areaId}
              onChange={(event) => setFilters((prev) => ({ ...prev, areaId: event.target.value }))}
            >
              <option value="all">Todas</option>
              {lifeAreas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="muted mb-1 block">Status</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={filters.status}
              onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
            >
              <option value="all">Todos</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {statusLabel[status] || status}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="muted mb-1 block">Prioridade</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={filters.priority}
              onChange={(event) => setFilters((prev) => ({ ...prev, priority: event.target.value }))}
            >
              <option value="all">Todas</option>
              {PRIORITY_OPTIONS.map((priority) => (
                <option key={priority} value={priority}>
                  {priorityLabel[priority] || priority}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="muted mb-1 block">Ordenar</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={filters.sortBy}
              onChange={(event) => setFilters((prev) => ({ ...prev, sortBy: event.target.value }))}
            >
              <option value="dueDate">Data limite</option>
              <option value="priority">Prioridade</option>
              <option value="estimatedTime">Tempo estimado</option>
            </select>
          </label>
        </div>
      </Card>

      <Card
        title="Criar Tarefa"
        subtitle="Captura rapida para todas as areas de vida"
        rightSlot={
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Funnel size={12} />
            {filtered.length} resultados
          </span>
        }
      >
        <form onSubmit={onCreateTask} className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
          <label className="xl:col-span-2">
            <span className="muted mb-1 block">Titulo</span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Titulo da tarefa"
              value={newTask.title}
              onChange={(event) => setNewTask((prev) => ({ ...prev, title: event.target.value }))}
            />
          </label>
          <label>
            <span className="muted mb-1 block">Area de vida</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={newTask.areaId}
              onChange={(event) => setNewTask((prev) => ({ ...prev, areaId: event.target.value }))}
            >
              {lifeAreas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="muted mb-1 block">Prioridade</span>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={newTask.priority}
              onChange={(event) => setNewTask((prev) => ({ ...prev, priority: event.target.value }))}
            >
              {PRIORITY_OPTIONS.map((priority) => (
                <option key={priority} value={priority}>
                  {priorityLabel[priority] || priority}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="muted mb-1 block">Tempo estimado (min)</span>
            <input
              type="number"
              min="5"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={newTask.estimatedTime}
              onChange={(event) => setNewTask((prev) => ({ ...prev, estimatedTime: Number(event.target.value) }))}
            />
          </label>
          <label>
            <span className="muted mb-1 block">Data limite</span>
            <input
              type="date"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              value={newTask.dueDate}
              onChange={(event) => setNewTask((prev) => ({ ...prev, dueDate: event.target.value }))}
            />
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
            >
              <PlusCircle size={16} />
              Adicionar
            </button>
          </div>
        </form>
      </Card>

      <Card title="Lista de Tarefas" subtitle="Visao operacional">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-2">Titulo</th>
                <th className="py-2">Area</th>
                <th className="py-2">Prioridade</th>
                <th className="py-2">Status</th>
                <th className="py-2">Prazo</th>
                <th className="py-2">Time</th>
                <th className="py-2">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((task) => (
                <tr key={task.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 pr-2 font-medium">{task.title}</td>
                  <td className="py-3 pr-2" style={{ color: areaMap[task.areaId]?.color }}>
                    {areaMap[task.areaId]?.name}
                  </td>
                  <td className="py-3 pr-2 capitalize">{priorityLabel[task.priority] || task.priority}</td>
                  <td className="py-3 pr-2 capitalize">{statusLabel[task.status] || task.status}</td>
                  <td className="py-3 pr-2">{task.dueDate}</td>
                  <td className="py-3 pr-2">{task.estimatedTime}m</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleTaskStatus(task.id)}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
                      >
                        {task.status === "done" ? "Voltar para pendente" : "Concluir"}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeTask(task.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
                      >
                        <Trash2 size={12} />
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TasksPage;
