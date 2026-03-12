import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import DailyPlannerPage from "./pages/DailyPlannerPage";
import TasksPage from "./pages/TasksPage";
import RoutinesPage from "./pages/RoutinesPage";
import GoalsPage from "./pages/GoalsPage";
import WeeklyReviewPage from "./pages/WeeklyReviewPage";
import LifeAnalyticsPage from "./pages/LifeAnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import { useLifeStore } from "./store/useLifeStore";
import LoginPage from "./pages/LoginPage";
import AdminPermissionsPage from "./pages/AdminPermissionsPage";

const App = () => {
  const isReady = useLifeStore((state) => state.isReady);
  const dataHydrated = useLifeStore((state) => state.dataHydrated);
  const bootError = useLifeStore((state) => state.bootError);
  const currentUser = useLifeStore((state) => state.currentUser);
  const isAdmin = currentUser?.role === "admin";

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">Inicializando aplicacao...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginPage />;
  }

  if (!dataHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">Carregando dados do usuario...</p>
      </div>
    );
  }

  return (
    <>
      {bootError ? (
        <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-xl border border-amber-300 bg-amber-100 px-4 py-2 text-xs text-amber-900 shadow-soft dark:border-amber-800 dark:bg-amber-900/80 dark:text-amber-100">
          {bootError}
        </div>
      ) : null}
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/planner" element={<DailyPlannerPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/routines" element={<RoutinesPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/weekly-review" element={<WeeklyReviewPage />} />
          <Route path="/analytics" element={<LifeAnalyticsPage />} />
          <Route path="/admin" element={isAdmin ? <AdminPermissionsPage /> : <Navigate to="/" replace />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
