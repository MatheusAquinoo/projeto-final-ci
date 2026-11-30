import type { PlanCategory, PlanFilters, SortOption, SubscriptionPlan } from '../types/plan';

export const CATEGORY_LABELS: Record<PlanCategory | 'all', string> = {
  all: 'Todas',
  streaming: 'Streaming',
  musica: 'Música',
  nuvem: 'Nuvem',
  jogos: 'Jogos',
  produtividade: 'Produtividade',
};

export const DEFAULT_FILTERS: PlanFilters = {
  search: '',
  category: 'all',
  maxPrice: null,
  onlyAdFree: false,
  sortBy: 'relevance',
};

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function calculateAnnualDiscountPercent(monthlyPrice: number, annualPrice: number): number {
  const fullYearPrice = monthlyPrice * 12;
  if (fullYearPrice <= 0 || annualPrice >= fullYearPrice) {
    return 0;
  }

  return Math.round(((fullYearPrice - annualPrice) / fullYearPrice) * 100);
}

function matchesSearch(plan: SubscriptionPlan, normalizedQuery: string): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const haystack = [
    plan.provider,
    plan.planName,
    CATEGORY_LABELS[plan.category],
    ...plan.benefits,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

function comparePlans(a: SubscriptionPlan, b: SubscriptionPlan, sortBy: SortOption): number {
  if (sortBy === 'price-asc') {
    return a.monthlyPrice - b.monthlyPrice;
  }

  if (sortBy === 'price-desc') {
    return b.monthlyPrice - a.monthlyPrice;
  }

  if (sortBy === 'rating-desc') {
    return b.rating - a.rating || a.monthlyPrice - b.monthlyPrice;
  }

  // relevance: keep sponsored highlights first, then highest rating
  const sponsoredDiff = Number(Boolean(b.sponsored)) - Number(Boolean(a.sponsored));
  if (sponsoredDiff !== 0) {
    return sponsoredDiff;
  }

  return b.rating - a.rating;
}

export function filterAndSortPlans(
  plans: SubscriptionPlan[],
  filters: PlanFilters,
): SubscriptionPlan[] {
  const normalizedQuery = filters.search.trim().toLowerCase();

  return plans
    .filter((plan) => {
      if (filters.category !== 'all' && plan.category !== filters.category) {
        return false;
      }

      if (filters.maxPrice !== null && plan.monthlyPrice > filters.maxPrice) {
        return false;
      }

      if (filters.onlyAdFree && plan.hasAds) {
        return false;
      }

      return matchesSearch(plan, normalizedQuery);
    })
    .sort((a, b) => comparePlans(a, b, filters.sortBy));
}
