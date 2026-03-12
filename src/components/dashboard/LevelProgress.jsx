import ProgressBar from "../common/ProgressBar";

const LevelProgress = ({ xp, levelInfo }) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between">
      <p className="font-medium text-slate-700 dark:text-slate-200">
        Nivel {levelInfo.currentLevel} - {levelInfo.levelName}
      </p>
      <p className="muted">{xp} XP</p>
    </div>
    <ProgressBar value={levelInfo.progress} />
    <p className="muted">Proximo: {levelInfo.nextLevelName}</p>
  </div>
);

export default LevelProgress;
