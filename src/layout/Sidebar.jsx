import { NavLink } from "react-router-dom";
import {
  BarChart3,
  CalendarCheck2,
  CheckSquare2,
  Flag,
  Gauge,
  HeartPulse,
  LogOut,
  PanelLeftClose,
  Settings2,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { NAV_ITEMS } from "../utils/constants";
import { useLifeStore } from "../store/useLifeStore";

const navIcons = {
  dashboard: Gauge,
  planner: CalendarCheck2,
  tasks: CheckSquare2,
  routines: Sparkles,
  goals: Flag,
  review: BarChart3,
  analytics: HeartPulse,
  admin: ShieldCheck,
  settings: Settings2
};

const Sidebar = () => {
  const sidebarOpen = useLifeStore((state) => state.sidebarOpen);
  const closeSidebar = useLifeStore((state) => state.closeSidebar);
  const currentUser = useLifeStore((state) => state.currentUser);
  const logout = useLifeStore((state) => state.logout);
  const visibleNavItems = NAV_ITEMS.filter(
    (item) => item.key !== "admin" || currentUser?.role === "admin"
  );

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/50 transition-opacity md:hidden ${sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={closeSidebar}
      />
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-72 border-r border-slate-200 bg-white/90 p-5 backdrop-blur-xl transition-transform dark:border-slate-800 dark:bg-slate-950/95 md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">LIFE OS</p>
            <p className="muted">Sistema Operacional de Vida</p>
          </div>
          <button
            type="button"
            onClick={closeSidebar}
            className="rounded-lg border border-slate-200 p-2 text-slate-500 dark:border-slate-700 md:hidden"
          >
            <PanelLeftClose size={16} />
          </button>
        </div>

        <nav className="space-y-1.5">
          {visibleNavItems.map((item) => {
            const Icon = navIcons[item.key];
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`
                }
              >
                {Icon ? <Icon size={17} /> : null}
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {currentUser?.nome || "Usuario"}
          </p>
          <p className="muted">@{currentUser?.login || "-"}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white dark:bg-slate-100 dark:text-slate-900"
          >
            <LogOut size={14} />
            Sair
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
