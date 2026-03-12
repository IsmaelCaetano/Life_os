import Card from "../components/common/Card";
import { useLifeStore } from "../store/useLifeStore";

const SettingsPage = () => {
  const settings = useLifeStore((state) => state.settings);
  const userProfile = useLifeStore((state) => state.userProfile);
  const setTheme = useLifeStore((state) => state.setTheme);
  const resetData = useLifeStore((state) => state.resetData);

  return (
    <div className="space-y-6">
      <Card title="Aparencia" subtitle="Personalize preferencias visuais">
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`rounded-xl border px-4 py-3 text-left ${settings.theme === "light" ? "border-slate-900 bg-slate-100 dark:border-slate-100 dark:bg-slate-800" : "border-slate-200 dark:border-slate-700"}`}
          >
            <p className="font-medium">Modo claro</p>
            <p className="muted">Workspace mais limpo e luminoso</p>
          </button>
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`rounded-xl border px-4 py-3 text-left ${settings.theme === "dark" ? "border-slate-900 bg-slate-100 dark:border-slate-100 dark:bg-slate-800" : "border-slate-200 dark:border-slate-700"}`}
          >
            <p className="font-medium">Modo escuro</p>
            <p className="muted">Menor contraste para foco prolongado</p>
          </button>
        </div>
      </Card>

      <Card title="Perfil e Progresso" subtitle="Estado atual da conta">
        <div className="space-y-2 text-sm">
          <p>
            <span className="text-slate-500">Nome:</span> {userProfile.name}
          </p>
          <p>
            <span className="text-slate-500">XP:</span> {userProfile.xp}
          </p>
        </div>
      </Card>

      <Card title="Controle de Dados" subtitle="Resetar dados de demonstracao">
        <button
          type="button"
          onClick={resetData}
          className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500"
        >
          Resetar Dados
        </button>
      </Card>
    </div>
  );
};

export default SettingsPage;
