import { Check, Monitor, ShieldCheck, Star, Tag } from 'lucide-react';
import {
  CATEGORY_LABELS,
  calculateAnnualDiscountPercent,
  formatCurrency,
} from '../domain/filters';
import type { SubscriptionPlan } from '../types/plan';

interface PlanCardProps {
  plan: SubscriptionPlan;
  isInCombo?: boolean;
  isCompared?: boolean;
  compareDisabled?: boolean;
  onToggleCombo?: (planId: string) => void;
  onToggleCompare?: (planId: string) => void;
}

export function PlanCard({
  plan,
  isInCombo = false,
  isCompared = false,
  compareDisabled = false,
  onToggleCombo,
  onToggleCompare,
}: PlanCardProps) {
  const annualDiscount = calculateAnnualDiscountPercent(plan.monthlyPrice, plan.annualPrice);

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${
        plan.sponsored ? 'border-amber-300 ring-1 ring-amber-200/70' : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            {CATEGORY_LABELS[plan.category]}
          </span>
          <div className="flex items-center gap-2">
            {plan.sponsored && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                <Tag className="h-3 w-3" aria-hidden="true" />
                {plan.sponsoredLabel ?? 'Patrocinado'}
              </span>
            )}
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700"
              aria-label={`Avaliação ${plan.rating} de 5`}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              {plan.rating.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="mt-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {plan.provider}
          </p>
          <h3 className="text-lg font-bold text-slate-900">{plan.planName}</h3>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-3">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-slate-900">
              {formatCurrency(plan.monthlyPrice)}
            </span>
            <span className="text-xs text-slate-500">/mês</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span>Anual: {formatCurrency(plan.annualPrice)}</span>
            {annualDiscount > 0 && (
              <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 font-semibold text-emerald-800">
                -{annualDiscount}% no anual
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Monitor className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {plan.maxScreens === 1 ? '1 tela/conta' : `Até ${plan.maxScreens} telas/contas`}
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck
              className={`h-3.5 w-3.5 ${plan.hasAds ? 'text-amber-500' : 'text-emerald-600'}`}
              aria-hidden="true"
            />
            {plan.hasAds ? 'Com anúncios' : 'Sem anúncios'}
          </span>
        </div>

        <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
          {plan.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {(onToggleCombo || onToggleCompare) && (
        <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
          {onToggleCombo && (
            <button
              type="button"
              onClick={() => onToggleCombo(plan.id)}
              className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                isInCombo
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isInCombo ? 'No meu combo' : 'Adicionar ao combo'}
            </button>
          )}
          {onToggleCompare && (
            <button
              type="button"
              disabled={!isCompared && compareDisabled}
              onClick={() => onToggleCompare(plan.id)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                isCompared
                  ? 'border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isCompared ? 'Comparando' : 'Comparar'}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
