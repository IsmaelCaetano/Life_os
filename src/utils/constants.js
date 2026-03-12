export const LIFE_AREA_DEFINITIONS = [
  { id: "work", name: "Trabalho", color: "#2563eb" },
  { id: "personal", name: "Vida Pessoal", color: "#0ea5e9" },
  { id: "family", name: "Familia", color: "#16a34a" },
  { id: "health", name: "Saude", color: "#ea580c" },
  { id: "learning", name: "Aprendizado", color: "#7c3aed" },
  { id: "business", name: "Negocio Paralelo", color: "#d97706" },
  { id: "spiritual", name: "Vida Espiritual", color: "#0891b2" },
  { id: "finance", name: "Financas", color: "#4f46e5" }
];

export const TIME_SLOTS = [
  { id: "morning", label: "Manha", timeRange: "06:00 - 11:00" },
  { id: "work", label: "Trabalho", timeRange: "11:00 - 17:00" },
  { id: "evening", label: "Noite (Inicio)", timeRange: "17:00 - 21:00" },
  { id: "night", label: "Noite", timeRange: "21:00 - 23:30" }
];

export const PRIORITY_OPTIONS = ["low", "medium", "high"];
export const STATUS_OPTIONS = ["todo", "in-progress", "done"];

export const NAV_ITEMS = [
  { to: "/", label: "Painel", key: "dashboard" },
  { to: "/planner", label: "Planejador Diario", key: "planner" },
  { to: "/tasks", label: "Tarefas", key: "tasks" },
  { to: "/routines", label: "Rotinas", key: "routines" },
  { to: "/goals", label: "Metas", key: "goals" },
  { to: "/weekly-review", label: "Revisao Semanal", key: "review" },
  { to: "/analytics", label: "Analises de Vida", key: "analytics" },
  { to: "/admin", label: "Permissoes", key: "admin" },
  { to: "/settings", label: "Configuracoes", key: "settings" }
];

export const USER_ROLE_OPTIONS = [
  { id: "user", label: "Usuario" },
  { id: "manager", label: "Gestor" },
  { id: "admin", label: "Admin" }
];

export const LEVELS = [
  { id: 1, name: "Iniciante", xp: 0 },
  { id: 2, name: "Focado", xp: 500 },
  { id: 3, name: "Disciplinado", xp: 1200 },
  { id: 4, name: "Mestre", xp: 2200 }
];
