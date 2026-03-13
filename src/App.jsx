import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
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

const FullScreenMessage = ({ message }) => (
  <div className="flex min-h-screen items-center justify-center">
    <p className="text-sm text-slate-500 dark:text-slate-400">{message}</p>
  </div>
);

const ProtectedRoutes = ({ currentUser, dataHydrated }) => {
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!dataHydrated) {
    return <FullScreenMessage message="Carregando dados do usuario..." />;
  }

  return <Outlet />;
};

const LoginRoute = ({ currentUser }) => {
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || "/";

  if (currentUser) {
    return <Navigate to={redirectPath} replace />;
  }

  return <LoginPage />;
};

const App = () => {
  const isReady = useLifeStore((state) => state.isReady);
  const bootError = useLifeStore((state) => state.bootError);
  const dataHydrated = useLifeStore((state) => state.dataHydrated);
  const currentUser = useLifeStore((state) => state.currentUser);
  const isAdmin = currentUser?.role === "admin";

  if (!isReady) {
    return <FullScreenMessage message="Inicializando aplicacao..." />;
  }

  return (
    <>
      {bootError ? (
        <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-xl border border-amber-300 bg-amber-100 px-4 py-2 text-xs text-amber-900 shadow-soft dark:border-amber-800 dark:bg-amber-900/80 dark:text-amber-100">
          {bootError}
        </div>
      ) : null}
      <Routes>
        <Route path="/login" element={<LoginRoute currentUser={currentUser} />} />
        <Route element={<ProtectedRoutes currentUser={currentUser} dataHydrated={dataHydrated} />}>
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
          </Route>
        </Route>
        <Route path="*" element={<Navigate to={currentUser ? "/" : "/login"} replace />} />
      </Routes>
    </>
  );
};

export default App;
