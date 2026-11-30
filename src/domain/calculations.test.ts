import { describe, expect, it } from 'vitest';
import type { SubscriptionPlan } from '../types/plan';
import {
  MAX_SPLIT_PEOPLE,
  MIN_SPLIT_PEOPLE,
  calculateComboSummary,
  clampSplitPeople,
  findBestValuePlanId,
  toggleIdInList,
} from './calculations';

const SAMPLE_PLANS: SubscriptionPlan[] = [
  {
    id: 'streaming-1',
    provider: 'CinePlus',
    planName: 'Ultra',
    category: 'streaming',
    monthlyPrice: 50,
    annualPrice: 480,
    maxScreens: 4,
    hasAds: false,
    rating: 4.8,
    benefits: ['4K'],
  },
  {
    id: 'music-1',
    provider: 'SomWave',
    planName: 'Família',
    category: 'musica',
    monthlyPrice: 30,
    annualPrice: 300,
    maxScreens: 6,
    hasAds: false,
    rating: 4.9,
    benefits: ['6 contas'],
  },
  {
    id: 'ads-1',
    provider: 'BasicTV',
    planName: 'Com Anúncios',
    category: 'streaming',
    monthlyPrice: 40,
    annualPrice: 480,
    maxScreens: 1,
    hasAds: true,
    rating: 3.9,
    benefits: ['HD'],
  },
];

describe('domain/calculations', () => {
  it('clamps split people within valid bounds', () => {
    expect(clampSplitPeople(0)).toBe(MIN_SPLIT_PEOPLE);
    expect(clampSplitPeople(-4)).toBe(MIN_SPLIT_PEOPLE);
    expect(clampSplitPeople(Number.NaN)).toBe(MIN_SPLIT_PEOPLE);
    expect(clampSplitPeople(3.9)).toBe(3);
    expect(clampSplitPeople(20)).toBe(MAX_SPLIT_PEOPLE);
  });

  it('calculates combo summary for annual billing and split between people', () => {
    const result = calculateComboSummary(SAMPLE_PLANS.slice(0, 2), 'annual', 2);

    expect(result.planCount).toBe(2);
    expect(result.monthlyTotal).toBe(80);
    expect(result.annualTotalWithoutDiscount).toBe(960);
    expect(result.annualTotalWithDiscount).toBe(780);
    expect(result.annualSavings).toBe(180);
    expect(result.effectiveAnnualCost).toBe(780);
    expect(result.effectiveMonthlyCost).toBe(65);
    expect(result.costPerPersonMonthly).toBe(32.5);
    expect(result.costPerPersonAnnual).toBe(390);
  });

  it('calculates combo summary for monthly billing and empty selection', () => {
    const monthly = calculateComboSummary([SAMPLE_PLANS[0]], 'monthly', 1);
    expect(monthly.effectiveMonthlyCost).toBe(50);
    expect(monthly.effectiveAnnualCost).toBe(600);
    expect(monthly.annualSavings).toBe(120);

    const empty = calculateComboSummary([], 'annual', 3);
    expect(empty.planCount).toBe(0);
    expect(empty.effectiveMonthlyCost).toBe(0);
    expect(empty.costPerPersonMonthly).toBe(0);
  });

  it('toggles ids in list and enforces optional maxItems cap', () => {
    expect(toggleIdInList([], 'a')).toEqual(['a']);
    expect(toggleIdInList(['a', 'b'], 'a')).toEqual(['b']);
    expect(toggleIdInList(['a', 'b'], 'c', 2)).toEqual(['a', 'b']);
    expect(toggleIdInList(['a', 'b'], 'b', 2)).toEqual(['a']);
  });

  it('finds best value plan based on rating, ad-free bonus and cost per screen', () => {
    expect(findBestValuePlanId([])).toBeNull();
    expect(findBestValuePlanId([SAMPLE_PLANS[0]])).toBe('streaming-1');
    expect(findBestValuePlanId(SAMPLE_PLANS)).toBe('music-1');
  });
});
