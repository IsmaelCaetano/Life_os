import { create } from "zustand";
import { createInitialState } from "../mock/mockData";
import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";

const USERS_TABLE = "app_users";
const STATE_TABLE = "life_os_state";
const getTodayKey = () => new Date().toISOString().slice(0, 10);

const baseState = createInitialState();
const validTheme = new Set(["light", "dark"]);
const validSlots = new Set(["morning", "work", "evening", "night"]);

const normalizeTask = (task) => ({
  id: task?.id || `task-${Date.now()}`,
  title: task?.title || "Tarefa sem titulo",
  description: task?.description ?? "",
  areaId: task?.areaId || "work",
  tags: Array.isArray(task?.tags) ? task.tags : [],
  priority: task?.priority || "medium",
  dueDate: task?.dueDate || getTodayKey(),
  status: task?.status || "todo",
  estimatedTime: Number.isFinite(task?.estimatedTime) ? task.estimatedTime : 30,
  timeOfDay: task?.timeOfDay || null,
  completedAt: task?.completedAt || null
});

const normalizeRoutine = (routine) => ({
  id: routine?.id || `routine-${Date.now()}`,
  name: routine?.name || "Nova rotina",
  areaId: routine?.areaId || "personal",
  timeOfDay: routine?.timeOfDay || "morning",
  tasks: Array.isArray(routine?.tasks) ? routine.tasks : [],
  estimatedDuration: Number.isFinite(routine?.estimatedDuration) ? routine.estimatedDuration : 30,
  recurrence: routine?.recurrence || "daily",
  streak: Number.isFinite(routine?.streak) ? routine.streak : 0
});

const normalizeGoal = (goal) => ({
  id: goal?.id || `goal-${Date.now()}`,
  title: goal?.title || "Nova meta",
  description: goal?.description ?? "",
  targetMetric: goal?.targetMetric || "pontos",
  targetValue: Number.isFinite(goal?.targetValue) ? goal.targetValue : 100,
  currentValue: Number.isFinite(goal?.currentValue) ? goal.currentValue : 0,
  areaId: goal?.areaId || "personal",
  relatedTasks: Array.isArray(goal?.relatedTasks) ? goal.relatedTasks : []
});

const normalizeLifeArea = (area) => ({
  id: area?.id || `area-${Date.now()}`,
  name: area?.name || "Area",
  color: area?.color || "#64748b"
});

const normalizeTimeLog = (log) => ({
  id: log?.id || `log-${Date.now()}`,
  date: log?.date || getTodayKey(),
  areaId: log?.areaId || "personal",
  minutes: Number.isFinite(log?.minutes) ? log.minutes : 0
});

const normalizeDailyPlan = (dailyPlan) => {
  const safePlan =
    dailyPlan && typeof dailyPlan === "object"
      ? dailyPlan
      : { morning: [], work: [], evening: [], night: [] };

  const normalized = {
    morning: [],
    work: [],
    evening: [],
    night: []
  };

  Object.keys(normalized).forEach((slot) => {
    const value = safePlan[slot];
    normalized[slot] = Array.isArray(value)
      ? value.filter((id) => typeof id === "string")
      : [];
  });

  return normalized;
};

const normalizeState = (mergedState) => ({
  ...mergedState,
  lifeAreas: Array.isArray(mergedState.lifeAreas)
    ? mergedState.lifeAreas.map(normalizeLifeArea).filter((area) => area.id && area.name)
    : baseState.lifeAreas,
  tasks: Array.isArray(mergedState.tasks) ? mergedState.tasks.map(normalizeTask) : baseState.tasks,
  routines: Array.isArray(mergedState.routines)
    ? mergedState.routines.map(normalizeRoutine)
    : baseState.routines,
  routineCompletions:
    mergedState.routineCompletions && typeof mergedState.routineCompletions === "object"
      ? mergedState.routineCompletions
      : baseState.routineCompletions,
  goals: Array.isArray(mergedState.goals) ? mergedState.goals.map(normalizeGoal) : baseState.goals,
  timeLogs: Array.isArray(mergedState.timeLogs)
    ? mergedState.timeLogs.map(normalizeTimeLog)
    : baseState.timeLogs,
  dailyPlan: normalizeDailyPlan(mergedState.dailyPlan),
  userProfile: {
    ...baseState.userProfile,
    ...(mergedState.userProfile && typeof mergedState.userProfile === "object" ? mergedState.userProfile : {}),
    name:
      typeof mergedState?.userProfile?.name === "string" && mergedState.userProfile.name.trim()
        ? mergedState.userProfile.name
        : baseState.userProfile.name,
    xp: Number.isFinite(mergedState?.userProfile?.xp)
      ? mergedState.userProfile.xp
      : baseState.userProfile.xp
  },
  settings: {
    ...baseState.settings,
    ...(mergedState.settings && typeof mergedState.settings === "object" ? mergedState.settings : {}),
    theme: validTheme.has(mergedState?.settings?.theme) ? mergedState.settings.theme : baseState.settings.theme
  }
});

const snapshotFromState = (state) => ({
  lifeAreas: state.lifeAreas,
  tasks: state.tasks,
  routines: state.routines,
  routineCompletions: state.routineCompletions,
  goals: state.goals,
  timeLogs: state.timeLogs,
  dailyPlan: state.dailyPlan,
  userProfile: state.userProfile,
  settings: state.settings
});

const upsertRemoteSnapshot = async (userId, payload) => {
  if (!isSupabaseConfigured || !supabase || !userId) return;

  const { error } = await supabase
    .from(STATE_TABLE)
    .upsert(
      {
        user_id: userId,
        payload,
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id" }
    );

  if (error) {
    // eslint-disable-next-line no-console
    console.error("Erro ao salvar estado no Supabase:", error);
  }
};

const loadRemoteSnapshot = async (userId) => {
  if (!isSupabaseConfigured || !supabase || !userId) return null;

  const { data, error } = await supabase
    .from(STATE_TABLE)
    .select("payload")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return data?.payload || null;
};

export const useLifeStore = create((set, get) => ({
  ...baseState,
  sidebarOpen: false,

  isReady: false,
  dataHydrated: false,
  bootError: "",

  authLoading: false,
  authError: "",
  currentUser: null,

  bootstrap: async () => {
    if (get().isReady) return;

    if (!isSupabaseConfigured || !supabase) {
      set({
        isReady: true,
        bootError: "Supabase nao configurado. Preencha o arquivo .env.",
        dataHydrated: false
      });
      return;
    }

    set({ isReady: true, bootError: "" });
  },

  login: async (login, senha) => {
    if (!isSupabaseConfigured || !supabase) {
      set({ authError: "Supabase nao configurado.", authLoading: false });
      return false;
    }

    set({ authLoading: true, authError: "" });

    try {
      const { data, error } = await supabase
        .from(USERS_TABLE)
        .select("id,nome,login,role")
        .eq("login", login)
        .eq("senha", senha)
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        set({ authLoading: false, authError: "Login ou senha invalidos." });
        return false;
      }

      const user = {
        id: data.id,
        nome: data.nome,
        login: data.login,
        role: data.role
      };

      set({
        currentUser: user,
        authLoading: false,
        authError: "",
        dataHydrated: false,
        userProfile: {
          ...get().userProfile,
          name: user.nome
        }
      });

      await get().loadUserData(user.id);
      return true;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Erro no login:", error);
      set({ authLoading: false, authError: "Erro ao autenticar no Supabase." });
      return false;
    }
  },

  logout: () => {
    set({
      ...snapshotFromState(baseState),
      currentUser: null,
      dataHydrated: false,
      authError: ""
    });
  },

  loadUserData: async (userId) => {
    if (!userId) return;

    set({ dataHydrated: false, bootError: "" });

    try {
      const remotePayload = await loadRemoteSnapshot(userId);

      if (remotePayload) {
        const normalized = normalizeState({ ...baseState, ...remotePayload });
        set({
          ...snapshotFromState(normalized),
          dataHydrated: true,
          userProfile: {
            ...normalized.userProfile,
            name: get().currentUser?.nome || normalized.userProfile.name
          },
          bootError: ""
        });
        return;
      }

      const fresh = {
        ...snapshotFromState(baseState),
        userProfile: {
          ...baseState.userProfile,
          name: get().currentUser?.nome || baseState.userProfile.name
        }
      };

      await upsertRemoteSnapshot(userId, fresh);
      set({ ...fresh, dataHydrated: true, bootError: "" });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Erro ao carregar dados do usuario:", error);
      set({
        ...snapshotFromState(baseState),
        dataHydrated: true,
        bootError: "Falha ao carregar dados do Supabase."
      });
    }
  },

  syncRemote: async () => {
    const userId = get().currentUser?.id;
    if (!userId || !get().dataHydrated) return;
    await upsertRemoteSnapshot(userId, snapshotFromState(get()));
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),

  setTheme: (theme) => {
    set((state) => ({
      settings: {
        ...state.settings,
        theme
      }
    }));
    void get().syncRemote();
  },

  toggleTheme: () => {
    set((state) => ({
      settings: {
        ...state.settings,
        theme: state.settings.theme === "dark" ? "light" : "dark"
      }
    }));
    void get().syncRemote();
  },

  addTask: (taskPayload) => {
    set((state) => ({
      tasks: [
        {
          id: `task-${Date.now()}`,
          description: "",
          tags: [],
          priority: "medium",
          status: "todo",
          estimatedTime: 30,
          dueDate: getTodayKey(),
          ...taskPayload
        },
        ...state.tasks
      ]
    }));
    void get().syncRemote();
  },

  removeTask: (taskId) => {
    set((state) => {
      const nextDailyPlan = {
        morning: (state.dailyPlan.morning || []).filter((id) => id !== taskId),
        work: (state.dailyPlan.work || []).filter((id) => id !== taskId),
        evening: (state.dailyPlan.evening || []).filter((id) => id !== taskId),
        night: (state.dailyPlan.night || []).filter((id) => id !== taskId)
      };

      return {
        tasks: state.tasks.filter((task) => task.id !== taskId),
        goals: state.goals.map((goal) => ({
          ...goal,
          relatedTasks: (goal.relatedTasks || []).filter((id) => id !== taskId)
        })),
        dailyPlan: nextDailyPlan
      };
    });
    void get().syncRemote();
  },

  updateTask: (taskId, patch) => {
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === taskId ? { ...task, ...patch } : task))
    }));
    void get().syncRemote();
  },

  toggleTaskStatus: (taskId) => {
    set((state) => {
      let xpGain = 0;
      const tasks = state.tasks.map((task) => {
        if (task.id !== taskId) return task;
        const nextStatus = task.status === "done" ? "todo" : "done";
        if (nextStatus === "done") xpGain = 20;
        return {
          ...task,
          status: nextStatus,
          completedAt: nextStatus === "done" ? new Date().toISOString() : null
        };
      });
      return {
        tasks,
        userProfile: {
          ...state.userProfile,
          xp: state.userProfile.xp + xpGain
        }
      };
    });
    void get().syncRemote();
  },

  addRoutine: (routinePayload) => {
    set((state) => ({
      routines: [
        {
          id: `routine-${Date.now()}`,
          tasks: [],
          recurrence: "daily",
          streak: 0,
          ...routinePayload
        },
        ...state.routines
      ]
    }));
    void get().syncRemote();
  },

  removeRoutine: (routineId) => {
    set((state) => {
      const nextCompletions = {};
      Object.entries(state.routineCompletions || {}).forEach(([dateKey, map]) => {
        const nextMap = { ...(map || {}) };
        delete nextMap[routineId];
        nextCompletions[dateKey] = nextMap;
      });

      return {
        routines: state.routines.filter((routine) => routine.id !== routineId),
        routineCompletions: nextCompletions
      };
    });
    void get().syncRemote();
  },

  completeRoutine: (routineId) => {
    set((state) => {
      const today = getTodayKey();
      const dayCompletions = state.routineCompletions[today] || {};
      if (dayCompletions[routineId]) return state;

      return {
        routineCompletions: {
          ...state.routineCompletions,
          [today]: {
            ...dayCompletions,
            [routineId]: true
          }
        },
        routines: state.routines.map((routine) =>
          routine.id === routineId ? { ...routine, streak: routine.streak + 1 } : routine
        ),
        userProfile: {
          ...state.userProfile,
          xp: state.userProfile.xp + 35
        }
      };
    });
    void get().syncRemote();
  },

  addGoal: (goalPayload) => {
    set((state) => ({
      goals: [
        {
          id: `goal-${Date.now()}`,
          targetMetric: "pontos",
          currentValue: 0,
          relatedTasks: [],
          ...goalPayload
        },
        ...state.goals
      ]
    }));
    void get().syncRemote();
  },

  removeGoal: (goalId) => {
    set((state) => ({
      goals: state.goals.filter((goal) => goal.id !== goalId)
    }));
    void get().syncRemote();
  },

  updateGoalProgress: (goalId, nextValue) => {
    set((state) => ({
      goals: state.goals.map((goal) =>
        goal.id === goalId ? { ...goal, currentValue: Math.max(0, nextValue) } : goal
      )
    }));
    void get().syncRemote();
  },

  moveTaskInPlan: (taskId, destinationSlot) => {
    set((state) => {
      if (!validSlots.has(destinationSlot)) return state;

      const slots = ["morning", "work", "evening", "night"];
      const nextPlan = { ...state.dailyPlan };
      slots.forEach((slot) => {
        nextPlan[slot] = (nextPlan[slot] || []).filter((id) => id !== taskId);
      });
      nextPlan[destinationSlot] = [...(nextPlan[destinationSlot] || []), taskId];

      const tasks = state.tasks.map((task) =>
        task.id === taskId ? { ...task, timeOfDay: destinationSlot } : task
      );

      return { dailyPlan: nextPlan, tasks };
    });
    void get().syncRemote();
  },

  resetData: () => {
    const fresh = createInitialState();
    const cleaned = {
      ...snapshotFromState(fresh),
      userProfile: {
        ...fresh.userProfile,
        name: get().currentUser?.nome || fresh.userProfile.name
      },
      sidebarOpen: false
    };
    set(cleaned);
    void get().syncRemote();
  }
}));
