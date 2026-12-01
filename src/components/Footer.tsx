const APP_VERSION = import.meta.env.VITE_APP_VERSION ?? '0.2.0';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <p>
          <strong className="font-semibold text-slate-700">PlanoCerto</strong>{' '}
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
            v{APP_VERSION}
          </span>{' '}
          — Projeto Final de Integração Contínua (CI/CD).
        </p>
        <p>Valores de referência meramente ilustrativos para simulação e comparação.</p>
      </div>
    </footer>
  );
}
