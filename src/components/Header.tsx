import { Layers, Sparkles } from 'lucide-react';

interface HeaderProps {
  selectedCount?: number;
  compareCount?: number;
}

export function Header({ selectedCount = 0, compareCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              PlanoCerto
            </h1>
            <p className="text-xs text-slate-500">
              Comparador de assinaturas e simulador de gastos
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium sm:gap-3 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Combo: {selectedCount}</span>
          </span>
          {compareCount > 0 && (
            <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-amber-700">
              Comparando: {compareCount}/3
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
