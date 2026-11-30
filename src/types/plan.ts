export type PlanCategory = 'streaming' | 'musica' | 'nuvem' | 'jogos' | 'produtividade';

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating-desc';

export type BillingCycle = 'monthly' | 'annual';

export interface SubscriptionPlan {
  id: string;
  provider: string;
  planName: string;
  category: PlanCategory;
  monthlyPrice: number;
  annualPrice: number;
  maxScreens: number;
  hasAds: boolean;
  rating: number;
  benefits: string[];
  sponsored?: boolean;
  sponsoredLabel?: string;
}

export interface PlanFilters {
  search: string;
  category: PlanCategory | 'all';
  maxPrice: number | null;
  onlyAdFree: boolean;
  sortBy: SortOption;
}
