import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_LABELS } from '../domain/filters';
import type { PlanCategory, PlanFilters, SortOption } from '../types/plan';

interface SearchFiltersProps {
  filters: PlanFilters;
  totalResults: number;
  onChange: (next: PlanFilters) => void;
  onReset: () => void;
}

const CATEGORIES: Array<PlanCategory | 'all'> = [
  'all',
  'streaming',
  'musica',
  'nuvem',
  'jogos',
  'produtividade',
];

export function SearchFilters({
  filters,
  totalResults,
  onChange,
  onReset,
}: SearchFiltersProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'all' ||
    filters.maxPrice !== null ||
    filters.onlyAdFree ||
    filters.sortBy !== 'relevance';

  return (
    <section
      aria-label="Filtros do catálogo"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="plan-search" className="sr-only">
            Buscar serviço ou benefício
          </label>
          <input
            id="plan-search"
            type="search"
            value={filters.search}
            onChange={(event) => onChange({ ...filters, search: event.target.value })}
            placeholder="Buscar por serviço, plano ou benefício (ex: 4K, família, 2 TB)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="max-price" className="text-xs font-medium text-slate-600">
              Até:
            </label>
            <select
              id="max-price"
              value={filters.maxPrice === null ? '' : String(filters.maxPrice)}
              onChange={(event) =>
                onChange({
                  ...filters,
                  maxPrice: event.target.value ? Number(event.target.value) : null,
                })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none sm:text-sm"
            >
              <option value="">Qualquer preço</option>
              <option value="25">R$ 25/mês</option>
              <option value="40">R$ 40/mês</option>
              <option value="60">R$ 60/mês</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <label htmlFor="sort-plans" className="sr-only">
              Ordenar planos
            </label>
            <select
              id="sort-plans"
              value={filters.sortBy}
              onChange={(event) =>
                onChange({ ...filters, sortBy: event.target.value as SortOption })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none sm:text-sm"
            >
              <option value="relevance">Relevância</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="rating-desc">Melhor avaliação</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Categorias">
          {CATEGORIES.map((category) => {
            const isActive = filters.category === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange({ ...filters, category })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {CATEGORY_LABELS[category]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
            <input
              type="checkbox"
              checked={filters.onlyAdFree}
              onChange={(event) => onChange({ ...filters, onlyAdFree: event.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            Apenas sem anúncios
          </label>

          <span className="text-xs text-slate-500">
            <strong className="font-semibold text-slate-800">{totalResults}</strong>{' '}
            {totalResults === 1 ? 'plano encontrado' : 'planos encontrados'}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Limpar filtros
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
