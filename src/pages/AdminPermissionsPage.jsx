import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, RefreshCcw, ShieldAlert, XCircle } from "lucide-react";
import Card from "../components/common/Card";
import { useLifeStore } from "../store/useLifeStore";
import { USER_ROLE_OPTIONS } from "../utils/constants";

const formatDateTime = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("pt-BR");
};

const AdminPermissionsPage = () => {
  const currentUser = useLifeStore((state) => state.currentUser);
  const adminLoading = useLifeStore((state) => state.adminLoading);
  const adminError = useLifeStore((state) => state.adminError);
  const accessRequests = useLifeStore((state) => state.accessRequests);
  const adminUsers = useLifeStore((state) => state.adminUsers);
  const loadAccessRequests = useLifeStore((state) => state.loadAccessRequests);
  const loadUsersForAdmin = useLifeStore((state) => state.loadUsersForAdmin);
  const reviewAccessRequest = useLifeStore((state) => state.reviewAccessRequest);
  const updateUserRole = useLifeStore((state) => state.updateUserRole);

  const [requestRoles, setRequestRoles] = useState({});
  const [userRoles, setUserRoles] = useState({});

  const isAdmin = currentUser?.role === "admin";

  useEffect(() => {
    if (!isAdmin) return;
    void Promise.all([loadAccessRequests(), loadUsersForAdmin()]);
  }, [isAdmin, loadAccessRequests, loadUsersForAdmin]);

  useEffect(() => {
    setRequestRoles((prev) => {
      const next = { ...prev };
      accessRequests.forEach((request) => {
        if (!next[request.id]) next[request.id] = request.requested_role || "user";
      });
      return next;
    });
  }, [accessRequests]);

  useEffect(() => {
    setUserRoles((prev) => {
      const next = { ...prev };
      adminUsers.forEach((user) => {
        if (!next[user.id]) next[user.id] = user.role || "user";
      });
      return next;
    });
  }, [adminUsers]);

  const pendingRequests = useMemo(
    () => accessRequests.filter((request) => request.status === "pending"),
    [accessRequests]
  );

  const reviewedRequests = useMemo(
    () => accessRequests.filter((request) => request.status !== "pending"),
    [accessRequests]
  );

  const reloadData = async () => {
    await Promise.all([loadAccessRequests(), loadUsersForAdmin()]);
  };

  const handleApproveRequest = async (requestId) => {
    const role = requestRoles[requestId] || "user";
    await reviewAccessRequest(requestId, "approved", role);
  };

  const handleRejectRequest = async (requestId) => {
    await reviewAccessRequest(requestId, "rejected", "user");
  };

  const handleSaveUserRole = async (userId) => {
    const nextRole = userRoles[userId] || "user";
    await updateUserRole(userId, nextRole);
  };

  if (!isAdmin) {
    return (
      <Card title="Permissoes" subtitle="Acesso restrito ao administrador">
        <div className="rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
          Esta area e exclusiva para administradores.
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card
        title="Aprovacoes de Acesso"
        subtitle="Solicitacoes de novos usuarios sem login"
        rightSlot={
          <button
            type="button"
            onClick={reloadData}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCcw size={14} />
            Atualizar
          </button>
        }
      >
        {adminError ? (
          <p className="mb-4 rounded-xl bg-rose-100 px-3 py-2 text-sm text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
            {adminError}
          </p>
        ) : null}

        {pendingRequests.length === 0 ? (
          <p className="muted">Nao ha solicitacoes pendentes.</p>
        ) : (
          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="rounded-xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40"
              >
                <div className="grid gap-3 md:grid-cols-2">
                  <p className="text-sm">
                    <span className="text-slate-500">Nome:</span> {request.nome}
                  </p>
                  <p className="text-sm">
                    <span className="text-slate-500">Login:</span> @{request.login}
                  </p>
                  <p className="text-sm">
                    <span className="text-slate-500">Solicitado em:</span> {formatDateTime(request.created_at)}
                  </p>
                  <label className="text-sm">
                    <span className="mb-1 block text-slate-500">Papel ao aprovar</span>
                    <select
                      value={requestRoles[request.id] || "user"}
                      onChange={(event) =>
                        setRequestRoles((prev) => ({ ...prev, [request.id]: event.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"
                    >
                      {USER_ROLE_OPTIONS.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <p className="mt-3 rounded-lg bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                  {request.justificativa || "Sem justificativa informada."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={adminLoading}
                    onClick={() => handleApproveRequest(request.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <CheckCircle2 size={14} />
                    Aprovar
                  </button>
                  <button
                    type="button"
                    disabled={adminLoading}
                    onClick={() => handleRejectRequest(request.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <XCircle size={14} />
                    Rejeitar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {reviewedRequests.length > 0 ? (
          <div className="mt-6">
            <h4 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Historico de solicitacoes
            </h4>
            <div className="space-y-2">
              {reviewedRequests.slice(-5).reverse().map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700"
                >
                  <p>
                    {request.nome} (@{request.login})
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      request.status === "approved"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300"
                    }`}
                  >
                    {request.status === "approved" ? "Aprovado" : "Rejeitado"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Card>

      <Card title="Gestao de Permissoes" subtitle="Atualize papeis dos usuarios cadastrados">
        {adminUsers.length === 0 ? (
          <p className="muted">Nenhum usuario cadastrado.</p>
        ) : (
          <div className="space-y-3">
            {adminUsers.map((user) => (
              <div
                key={user.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{user.nome}</p>
                  <p className="text-xs text-slate-500">
                    @{user.login} • criado em {formatDateTime(user.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={userRoles[user.id] || "user"}
                    onChange={(event) =>
                      setUserRoles((prev) => ({ ...prev, [user.id]: event.target.value }))
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"
                  >
                    {USER_ROLE_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={adminLoading || userRoles[user.id] === user.role}
                    onClick={() => handleSaveUserRole(user.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
                  >
                    <ShieldAlert size={14} />
                    Salvar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AdminPermissionsPage;
