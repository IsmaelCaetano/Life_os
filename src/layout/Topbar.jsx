import { Menu, MoonStar, SunMedium } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLifeStore } from "../store/useLifeStore";

const titleByPath = {
  "/": "Painel",
  "/planner": "Planejador Diario",
  "/tasks": "Tarefas",
  "/routines": "Rotinas",
  "/goals": "Metas",
  "/weekly-review": "Revisao Semanal",
  "/analytics": "Analises de Vida",
  "/settings": "Configuracoes"
};

const Topbar = () => {
  const location = useLocation();
  const toggleSidebar = useLifeStore((state) => state.toggleSidebar);
  const toggleTheme = useLifeStore((state) => state.toggleTheme);
  const theme = useLifeStore((state) => state.settings.theme);

  return (
    <header className="sticky top-0 z-20 mb-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="rounded-lg border border-slate-200 p-2 text-slate-500 dark:border-slate-700 md:hidden"
        >
          <Menu size={16} />
        </button>
        <div>
          <h1 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
            {titleByPath[location.pathname] || "LIFE OS"}
          </h1>
          <p className="muted">Planeje seu dia. Evolua sua vida.</p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        {theme === "dark" ? <SunMedium size={17} /> : <MoonStar size={17} />}
      </button>
    </header>
  );
};

export default Topbar;
