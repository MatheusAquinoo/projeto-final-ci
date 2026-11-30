import type { BillingCycle, SubscriptionPlan } from '../types/plan';

export interface ComboSummaryResult {
  planCount: number;
  monthlyTotal: number;
  annualTotalWithoutDiscount: number;
  annualTotalWithDiscount: number;
  annualSavings: number;
  effectiveMonthlyCost: number;
  effectiveAnnualCost: number;
  costPerPersonMonthly: number;
  costPerPersonAnnual: number;
}

export const MAX_COMPARE_PLANS = 3;
export const MIN_SPLIT_PEOPLE = 1;
export const MAX_SPLIT_PEOPLE = 6;

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function clampSplitPeople(splitBetween: number): number {
  if (!Number.isFinite(splitBetween)) {
    return MIN_SPLIT_PEOPLE;
  }

  return Math.min(MAX_SPLIT_PEOPLE, Math.max(MIN_SPLIT_PEOPLE, Math.floor(splitBetween)));
}

export function calculateComboSummary(
  plans: SubscriptionPlan[],
  billingCycle: BillingCycle,
  splitBetween: number,
): ComboSummaryResult {
  const safePeople = clampSplitPeople(splitBetween);

  const monthlyTotal = roundCurrency(plans.reduce((sum, plan) => sum + plan.monthlyPrice, 0));
  const annualTotalWithoutDiscount = roundCurrency(monthlyTotal * 12);
  const annualTotalWithDiscount = roundCurrency(
    plans.reduce((sum, plan) => sum + plan.annualPrice, 0),
  );
  const annualSavings = roundCurrency(
    Math.max(0, annualTotalWithoutDiscount - annualTotalWithDiscount),
  );

  const effectiveAnnualCost =
    billingCycle === 'annual' ? annualTotalWithDiscount : annualTotalWithoutDiscount;
  const effectiveMonthlyCost =
    billingCycle === 'annual' ? roundCurrency(annualTotalWithDiscount / 12) : monthlyTotal;

  return {
    planCount: plans.length,
    monthlyTotal,
    annualTotalWithoutDiscount,
    annualTotalWithDiscount,
    annualSavings,
    effectiveMonthlyCost,
    effectiveAnnualCost,
    costPerPersonMonthly: roundCurrency(effectiveMonthlyCost / safePeople),
    costPerPersonAnnual: roundCurrency(effectiveAnnualCost / safePeople),
  };
}

export function toggleIdInList(list: string[], id: string, maxItems?: number): string[] {
  if (list.includes(id)) {
    return list.filter((item) => item !== id);
  }

  if (maxItems !== undefined && list.length >= maxItems) {
    return list;
  }

  return [...list, id];
}

export function findBestValuePlanId(plans: SubscriptionPlan[]): string | null {
  if (plans.length === 0) {
    return null;
  }

  let bestPlan = plans[0];
  let bestScore = computeValueScore(bestPlan);

  for (const plan of plans.slice(1)) {
    const score = computeValueScore(plan);
    if (score > bestScore) {
      bestScore = score;
      bestPlan = plan;
    }
  }

  return bestPlan.id;
}

function computeValueScore(plan: SubscriptionPlan): number {
  const costPerScreen = plan.monthlyPrice / Math.max(1, plan.maxScreens);
  const adFreeBonus = plan.hasAds ? 0 : 0.4;
  return (plan.rating + adFreeBonus) / Math.max(1, costPerScreen);
}
