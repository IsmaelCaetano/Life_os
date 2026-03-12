import React from "react";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Keep a log for local debugging without crashing into a blank page.
    // eslint-disable-next-line no-console
    console.error("LIFE OS runtime error:", error, errorInfo);

    // One automatic recovery attempt for corrupted persisted state.
    const autoResetKey = "life-os-auto-reset-attempted";
    if (!sessionStorage.getItem(autoResetKey)) {
      sessionStorage.setItem(autoResetKey, "1");
      localStorage.removeItem("life-os-storage");
      window.location.reload();
    }
  }

  handleReset = () => {
    localStorage.removeItem("life-os-storage");
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl border border-slate-300 bg-white p-6 text-slate-800 shadow-soft dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <h1 className="font-display text-xl font-semibold">O app encontrou um erro</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Isso pode acontecer com dados inconsistentes. Normalmente o reset resolve.
            </p>
            {this.state.error?.message ? (
              <p className="mt-3 rounded-lg bg-slate-100 p-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {this.state.error.message}
              </p>
            ) : null}
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Resetar Dados
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
