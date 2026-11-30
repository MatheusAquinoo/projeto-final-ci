import { useMemo, useState } from 'react';
import { ComboSummary } from './components/ComboSummary';
import { ComparePanel } from './components/ComparePanel';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PlanCard } from './components/PlanCard';
import { SearchFilters } from './components/SearchFilters';
import { SponsoredBanner } from './components/SponsoredBanner';
import rawPlans from './data/plans.json';
import { MAX_COMPARE_PLANS } from './domain/calculations';
import { DEFAULT_FILTERS, filterAndSortPlans } from './domain/filters';
import { useCombo } from './hooks/useCombo';
import type { PlanFilters, SubscriptionPlan } from './types/plan';

const PLANS = rawPlans as SubscriptionPlan[];

export function App() {
  const [filters, setFilters] = useState<PlanFilters>(DEFAULT_FILTERS);
  const {
    selectedIds,
    selectedPlans,
    compareIds,
    comparedPlans,
    billingCycle,
    splitBetween,
    summary,
    setBillingCycle,
    updateSplitBetween,
    toggleCombo,
    clearCombo,
    toggleCompare,
    clearCompare,
  } = useCombo(PLANS);

  const visiblePlans = useMemo(() => filterAndSortPlans(PLANS, filters), [filters]);
  const compareLimitReached = compareIds.length >= MAX_COMPARE_PLANS;

  return (
    <div className="flex min-h-screen flex-col">
      <Header selectedCount={selectedIds.length} compareCount={compareIds.length} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-2xl bg-indigo-950 px-6 py-8 text-white shadow-sm sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
            Controle inteligente de assinaturas
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
            Compare serviços digitais, descubra quanto gasta no ano e encontre o combo ideal.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-indigo-100/90 sm:text-base">
            Filtre por categoria, compare até 3 planos lado a lado e simule a economia do plano
            anual ou do rateio em grupo.
          </p>
        </section>

        <SponsoredBanner />

        <ComboSummary
          selectedPlans={selectedPlans}
          summary={summary}
          billingCycle={billingCycle}
          splitBetween={splitBetween}
          onChangeBillingCycle={setBillingCycle}
          onChangeSplitBetween={updateSplitBetween}
          onRemovePlan={toggleCombo}
          onClear={clearCombo}
        />

        <ComparePanel plans={comparedPlans} onRemove={toggleCompare} onClear={clearCompare} />

        <SearchFilters
          filters={filters}
          totalResults={visiblePlans.length}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        <section id="catalogo" aria-label="Catálogo de planos">
          {visiblePlans.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-800">
                Nenhum plano encontrado com esses filtros.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Tente limpar os filtros ou aumentar a faixa de preço mensal.
              </p>
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Redefinir filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visiblePlans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  isInCombo={selectedIds.includes(plan.id)}
                  isCompared={compareIds.includes(plan.id)}
                  compareDisabled={compareLimitReached}
                  onToggleCombo={toggleCombo}
                  onToggleCompare={toggleCompare}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
