import { useState } from "react";
import { LockKeyhole, Send, UserPlus, UserRound } from "lucide-react";
import { useLifeStore } from "../store/useLifeStore";

const LoginPage = () => {
  const loginAction = useLifeStore((state) => state.login);
  const signupAction = useLifeStore((state) => state.signup);
  const requestAccess = useLifeStore((state) => state.requestAccess);
  const clearAuthFeedback = useLifeStore((state) => state.clearAuthFeedback);
  const authLoading = useLifeStore((state) => state.authLoading);
  const authError = useLifeStore((state) => state.authError);
  const authNotice = useLifeStore((state) => state.authNotice);
  const bootError = useLifeStore((state) => state.bootError);

  const [activeTab, setActiveTab] = useState("login");
  const [loginForm, setLoginForm] = useState({
    login: "",
    senha: ""
  });
  const [signupForm, setSignupForm] = useState({
    nome: "",
    login: "",
    senha: ""
  });
  const [requestForm, setRequestForm] = useState({
    nome: "",
    login: "",
    senha: "",
    justificativa: ""
  });

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    await loginAction(loginForm.login.trim(), loginForm.senha);
  };

  const handleSignupSubmit = async (event) => {
    event.preventDefault();
    await signupAction(signupForm);
  };

  const handleRequestSubmit = async (event) => {
    event.preventDefault();
    const isSent = await requestAccess(requestForm);
    if (isSent) {
      setRequestForm({
        nome: "",
        login: "",
        senha: "",
        justificativa: ""
      });
    }
  };

  const switchTab = (nextTab) => {
    setActiveTab(nextTab);
    clearAuthFeedback();
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">Entrar no LIFE OS</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Acesse sua conta, crie um login ou envie pedido de acesso.
        </p>
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
          Primeiro acesso admin: ismaelcaetano
        </p>

        {bootError ? (
          <p className="mt-4 rounded-xl bg-amber-100 px-3 py-2 text-sm text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
            {bootError}
          </p>
        ) : null}

        <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => switchTab("login")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold ${
              activeTab === "login"
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-100"
                : "text-slate-500 dark:text-slate-300"
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => switchTab("signup")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold ${
              activeTab === "signup"
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-100"
                : "text-slate-500 dark:text-slate-300"
            }`}
          >
            Criar conta
          </button>
          <button
            type="button"
            onClick={() => switchTab("request")}
            className={`rounded-lg px-3 py-2 text-xs font-semibold ${
              activeTab === "request"
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-100"
                : "text-slate-500 dark:text-slate-300"
            }`}
          >
            Pedir acesso
          </button>
        </div>

        {activeTab === "login" ? (
          <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Login</span>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">
                <UserRound size={16} className="text-slate-400" />
                <input
                  type="text"
                  value={loginForm.login}
                  onChange={(event) =>
                    setLoginForm((prev) => ({ ...prev, login: event.target.value }))
                  }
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
                  value={loginForm.senha}
                  onChange={(event) =>
                    setLoginForm((prev) => ({ ...prev, senha: event.target.value }))
                  }
                  placeholder="Digite sua senha"
                  className="w-full bg-transparent text-sm outline-none"
                  autoComplete="current-password"
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
            >
              {authLoading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        ) : null}

        {activeTab === "signup" ? (
          <form onSubmit={handleSignupSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Nome</span>
              <input
                type="text"
                value={signupForm.nome}
                onChange={(event) =>
                  setSignupForm((prev) => ({ ...prev, nome: event.target.value }))
                }
                placeholder="Digite seu nome"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Login</span>
              <input
                type="text"
                value={signupForm.login}
                onChange={(event) =>
                  setSignupForm((prev) => ({ ...prev, login: event.target.value }))
                }
                placeholder="Escolha seu login"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Senha</span>
              <input
                type="password"
                value={signupForm.senha}
                onChange={(event) =>
                  setSignupForm((prev) => ({ ...prev, senha: event.target.value }))
                }
                placeholder="Crie sua senha"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
            >
              <UserPlus size={16} />
              {authLoading ? "Criando..." : "Criar conta"}
            </button>
          </form>
        ) : null}

        {activeTab === "request" ? (
          <form onSubmit={handleRequestSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Nome</span>
              <input
                type="text"
                value={requestForm.nome}
                onChange={(event) =>
                  setRequestForm((prev) => ({ ...prev, nome: event.target.value }))
                }
                placeholder="Digite seu nome"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Login desejado</span>
              <input
                type="text"
                value={requestForm.login}
                onChange={(event) =>
                  setRequestForm((prev) => ({ ...prev, login: event.target.value }))
                }
                placeholder="Escolha um login"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Senha</span>
              <input
                type="password"
                value={requestForm.senha}
                onChange={(event) =>
                  setRequestForm((prev) => ({ ...prev, senha: event.target.value }))
                }
                placeholder="Crie uma senha para aprovacao"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Justificativa (opcional)</span>
              <textarea
                rows={3}
                value={requestForm.justificativa}
                onChange={(event) =>
                  setRequestForm((prev) => ({ ...prev, justificativa: event.target.value }))
                }
                placeholder="Explique por que precisa de acesso"
                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
            >
              <Send size={16} />
              {authLoading ? "Enviando..." : "Enviar solicitacao"}
            </button>
          </form>
        ) : null}

        {authError ? (
          <p className="mt-4 rounded-xl bg-rose-100 px-3 py-2 text-sm text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
            {authError}
          </p>
        ) : null}

        {authNotice ? (
          <p className="mt-4 rounded-xl bg-emerald-100 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
            {authNotice}
          </p>
        ) : null}
      </section>
    </main>
  );
};

export default LoginPage;
