import { describe, expect, it } from 'vitest';
import type { SubscriptionPlan } from '../types/plan';
import {
  DEFAULT_FILTERS,
  calculateAnnualDiscountPercent,
  filterAndSortPlans,
  formatCurrency,
} from './filters';

const MOCK_PLANS: SubscriptionPlan[] = [
  {
    id: 'p1',
    provider: 'AlphaStream',
    planName: 'Ultra 4K',
    category: 'streaming',
    monthlyPrice: 50,
    annualPrice: 480,
    maxScreens: 4,
    hasAds: false,
    rating: 4.7,
    benefits: ['4K HDR', 'Downloads offline'],
    sponsored: true,
    sponsoredLabel: 'Destaque',
  },
  {
    id: 'p2',
    provider: 'BetaMusic',
    planName: 'Básico',
    category: 'musica',
    monthlyPrice: 20,
    annualPrice: 240,
    maxScreens: 1,
    hasAds: true,
    rating: 4.9,
    benefits: ['Podcasts', 'Playlists'],
  },
  {
    id: 'p3',
    provider: 'GammaCloud',
    planName: 'Família 2 TB',
    category: 'nuvem',
    monthlyPrice: 35,
    annualPrice: 350,
    maxScreens: 5,
    hasAds: false,
    rating: 4.9,
    benefits: ['2 TB compartilháveis', 'Backup automático'],
  },
];

describe('domain/filters', () => {
  it('formats BRL currency values consistently', () => {
    const formatted = formatCurrency(39.9);
    expect(formatted).toContain('39,90');
    expect(formatted).toContain('R$');
  });

  it('calculates annual discount percentage and handles edge cases', () => {
    expect(calculateAnnualDiscountPercent(50, 480)).toBe(20);
    expect(calculateAnnualDiscountPercent(20, 240)).toBe(0);
    expect(calculateAnnualDiscountPercent(20, 260)).toBe(0);
    expect(calculateAnnualDiscountPercent(0, 0)).toBe(0);
  });

  it('keeps sponsored plans first when sorting by relevance', () => {
    const result = filterAndSortPlans(MOCK_PLANS, DEFAULT_FILTERS);
    expect(result.map((p) => p.id)).toEqual(['p1', 'p2', 'p3']);
  });

  it('filters by category, max monthly price and ad-free flag', () => {
    const byCategory = filterAndSortPlans(MOCK_PLANS, {
      ...DEFAULT_FILTERS,
      category: 'musica',
    });
    expect(byCategory.map((p) => p.id)).toEqual(['p2']);

    const byPriceAndAdFree = filterAndSortPlans(MOCK_PLANS, {
      ...DEFAULT_FILTERS,
      maxPrice: 40,
      onlyAdFree: true,
    });
    expect(byPriceAndAdFree.map((p) => p.id)).toEqual(['p3']);
  });

  it('matches search queries against provider, plan name, category and benefits', () => {
    const byBenefit = filterAndSortPlans(MOCK_PLANS, {
      ...DEFAULT_FILTERS,
      search: '  backup  ',
    });
    expect(byBenefit.map((p) => p.id)).toEqual(['p3']);

    const byCategoryLabel = filterAndSortPlans(MOCK_PLANS, {
      ...DEFAULT_FILTERS,
      search: 'música',
    });
    expect(byCategoryLabel.map((p) => p.id)).toEqual(['p2']);
  });

  it('sorts by ascending price, descending price and rating', () => {
    const asc = filterAndSortPlans(MOCK_PLANS, { ...DEFAULT_FILTERS, sortBy: 'price-asc' });
    expect(asc.map((p) => p.id)).toEqual(['p2', 'p3', 'p1']);

    const desc = filterAndSortPlans(MOCK_PLANS, { ...DEFAULT_FILTERS, sortBy: 'price-desc' });
    expect(desc.map((p) => p.id)).toEqual(['p1', 'p3', 'p2']);

    const byRating = filterAndSortPlans(MOCK_PLANS, { ...DEFAULT_FILTERS, sortBy: 'rating-desc' });
    expect(byRating.map((p) => p.id)).toEqual(['p2', 'p3', 'p1']);
  });
});
