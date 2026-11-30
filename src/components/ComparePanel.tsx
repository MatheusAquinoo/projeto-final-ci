import { Award, Scale, X } from 'lucide-react';
import { findBestValuePlanId } from '../domain/calculations';
import { calculateAnnualDiscountPercent, formatCurrency } from '../domain/filters';
import type { SubscriptionPlan } from '../types/plan';

interface ComparePanelProps {
  plans: SubscriptionPlan[];
  onRemove: (planId: string) => void;
  onClear: () => void;
}

export function ComparePanel({ plans, onRemove, onClear }: ComparePanelProps) {
  if (plans.length === 0) {
    return null;
  }

  const bestValueId = plans.length >= 2 ? findBestValuePlanId(plans) : null;

  return (
    <section
      aria-label="Comparação lado a lado de planos"
      className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-amber-600" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900">
            Comparador Lado a Lado ({plans.length}/3)
          </h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          Limpar comparação
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th scope="col" className="py-2 pr-4 font-semibold text-slate-500">
                Critério
              </th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col" className="px-3 py-2 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-indigo-600">{plan.provider}</p>
                      <p className="font-bold text-slate-900">{plan.planName}</p>
                      {bestValueId === plan.id && (
                        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <Award className="h-3 w-3" aria-hidden="true" />
                          Melhor custo-benefício
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={`Remover ${plan.provider} ${plan.planName} da comparação`}
                      onClick={() => onRemove(plan.id)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            <tr>
              <th scope="row" className="py-2.5 pr-4 font-medium text-slate-600">
                Preço mensal
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className="px-3 py-2.5 font-semibold text-slate-900">
                  {formatCurrency(plan.monthlyPrice)}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-4 font-medium text-slate-600">
                Preço anual
              </th>
              {plans.map((plan) => {
                const discount = calculateAnnualDiscountPercent(
                  plan.monthlyPrice,
                  plan.annualPrice,
                );
                return (
                  <td key={plan.id} className="px-3 py-2.5 text-slate-700">
                    {formatCurrency(plan.annualPrice)}{' '}
                    {discount > 0 && (
                      <span className="text-xs font-semibold text-emerald-700">(-{discount}%)</span>
                    )}
                  </td>
                );
              })}
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-4 font-medium text-slate-600">
                Telas / contas
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className="px-3 py-2.5 text-slate-700">
                  {plan.maxScreens}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-4 font-medium text-slate-600">
                Anúncios
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className="px-3 py-2.5 text-slate-700">
                  {plan.hasAds ? 'Com anúncios' : 'Sem anúncios'}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-4 font-medium text-slate-600">
                Avaliação
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className="px-3 py-2.5 font-semibold text-slate-800">
                  {plan.rating.toFixed(1)} / 5.0
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
