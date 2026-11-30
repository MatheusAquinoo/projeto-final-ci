import { Calculator, PiggyBank, Trash2, Users, X } from 'lucide-react';
import type { ComboSummaryResult } from '../domain/calculations';
import { formatCurrency } from '../domain/filters';
import type { BillingCycle, SubscriptionPlan } from '../types/plan';

interface ComboSummaryProps {
  selectedPlans: SubscriptionPlan[];
  summary: ComboSummaryResult;
  billingCycle: BillingCycle;
  splitBetween: number;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onChangeSplitBetween: (people: number) => void;
  onRemovePlan: (planId: string) => void;
  onClear: () => void;
}

export function ComboSummary({
  selectedPlans,
  summary,
  billingCycle,
  splitBetween,
  onChangeBillingCycle,
  onChangeSplitBetween,
  onRemovePlan,
  onClear,
}: ComboSummaryProps) {
  return (
    <section
      aria-label="Simulador de combo de assinaturas"
      className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Simulador do Meu Combo</h2>
            <p className="text-xs text-slate-500">
              Combine serviços para calcular gasto mensal, anual e rateio entre pessoas.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Ciclo de cobrança"
            className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'monthly'}
              onClick={() => onChangeBillingCycle('monthly')}
              className={`rounded-lg px-3 py-1.5 transition ${
                billingCycle === 'monthly'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              aria-pressed={billingCycle === 'annual'}
              onClick={() => onChangeBillingCycle('annual')}
              className={`rounded-lg px-3 py-1.5 transition ${
                billingCycle === 'annual'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Anual
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <label htmlFor="split-people" className="text-xs font-medium text-slate-600">
              Dividir por:
            </label>
            <select
              id="split-people"
              value={splitBetween}
              onChange={(event) => onChangeSplitBetween(Number(event.target.value))}
              className="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={count}>
                  {count === 1 ? '1 pessoa' : `${count} pessoas`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {selectedPlans.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          Seu combo ainda está vazio. Clique em <strong>Adicionar ao combo</strong> em qualquer
          plano abaixo para simular seus custos.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-xs font-medium text-slate-500">
                Total mensal {billingCycle === 'annual' ? '(equivalente anual)' : ''}
              </p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {formatCurrency(summary.effectiveMonthlyCost)}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-xs font-medium text-slate-500">Total anual</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {formatCurrency(summary.effectiveAnnualCost)}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3.5">
              <p className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                <PiggyBank className="h-3.5 w-3.5" aria-hidden="true" />
                Economia no anual
              </p>
              <p className="mt-1 text-xl font-extrabold text-emerald-800">
                {formatCurrency(summary.annualSavings)}
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-3.5">
              <p className="text-xs font-medium text-indigo-700">
                Por pessoa/mês ({splitBetween}x)
              </p>
              <p className="mt-1 text-xl font-extrabold text-indigo-900">
                {formatCurrency(summary.costPerPersonMonthly)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {selectedPlans.map((plan) => (
                <span
                  key={plan.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100/80 px-3 py-1 text-xs font-semibold text-indigo-900"
                >
                  {plan.provider} — {plan.planName}
                  <button
                    type="button"
                    aria-label={`Remover ${plan.provider} ${plan.planName} do combo`}
                    onClick={() => onRemovePlan(plan.id)}
                    className="rounded-full p-0.5 text-indigo-700 hover:bg-indigo-200"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Limpar combo
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
