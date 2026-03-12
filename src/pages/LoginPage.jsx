import { useState } from "react";
import { LockKeyhole, UserRound } from "lucide-react";
import { useLifeStore } from "../store/useLifeStore";

const LoginPage = () => {
  const loginAction = useLifeStore((state) => state.login);
  const authLoading = useLifeStore((state) => state.authLoading);
  const authError = useLifeStore((state) => state.authError);
  const bootError = useLifeStore((state) => state.bootError);

  const [form, setForm] = useState({
    login: "",
    senha: ""
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await loginAction(form.login.trim(), form.senha);
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">Entrar no LIFE OS</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Acesse sua conta para abrir seu painel de vida.
        </p>
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
          Primeiro acesso admin: ismaelcaetano
        </p>

        {bootError ? (
          <p className="mt-4 rounded-xl bg-amber-100 px-3 py-2 text-sm text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
            {bootError}
          </p>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Login</span>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">
              <UserRound size={16} className="text-slate-400" />
              <input
                type="text"
                value={form.login}
                onChange={(event) => setForm((prev) => ({ ...prev, login: event.target.value }))}
                placeholder="Digite seu login"
                className="w-full bg-transparent text-sm outline-none"
                autoComplete="username"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Senha</span>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">
              <LockKeyhole size={16} className="text-slate-400" />
              <input
                type="password"
                value={form.senha}
                onChange={(event) => setForm((prev) => ({ ...prev, senha: event.target.value }))}
                placeholder="Digite sua senha"
                className="w-full bg-transparent text-sm outline-none"
                autoComplete="current-password"
              />
            </div>
          </label>

          {authError ? (
            <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
              {authError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
          >
            {authLoading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default LoginPage;
