import { LIFE_AREA_DEFINITIONS } from "../utils/constants";

export const createInitialState = () => ({
  lifeAreas: LIFE_AREA_DEFINITIONS,
  tasks: [],
  routines: [],
  routineCompletions: {},
  goals: [],
  timeLogs: [],
  dailyPlan: {
    morning: [],
    work: [],
    evening: [],
    night: []
  },
  userProfile: {
    name: "Usuario",
    xp: 0
  },
  settings: {
    theme: "dark",
    compactMode: false
  }
});
