import { useEffect, useMemo, useState } from 'react';
import {
  MAX_COMPARE_PLANS,
  calculateComboSummary,
  clampSplitPeople,
  toggleIdInList,
} from '../domain/calculations';
import type { BillingCycle, SubscriptionPlan } from '../types/plan';

const STORAGE_KEY = 'planocerto:combo:v1';

function readStoredIds(validIds: Set<string>): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is string => typeof item === 'string' && validIds.has(item));
  } catch {
    return [];
  }
}

export function useCombo(allPlans: SubscriptionPlan[]) {
  const validIds = useMemo(() => new Set(allPlans.map((plan) => plan.id)), [allPlans]);

  const [selectedIds, setSelectedIds] = useState<string[]>(() => readStoredIds(validIds));
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [splitBetween, setSplitBetween] = useState<number>(1);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [selectedIds]);

  const selectedPlans = useMemo(
    () => allPlans.filter((plan) => selectedIds.includes(plan.id)),
    [allPlans, selectedIds],
  );

  const comparedPlans = useMemo(
    () => allPlans.filter((plan) => compareIds.includes(plan.id)),
    [allPlans, compareIds],
  );

  const summary = useMemo(
    () => calculateComboSummary(selectedPlans, billingCycle, splitBetween),
    [selectedPlans, billingCycle, splitBetween],
  );

  function toggleCombo(planId: string) {
    setSelectedIds((current) => toggleIdInList(current, planId));
  }

  function clearCombo() {
    setSelectedIds([]);
  }

  function toggleCompare(planId: string) {
    setCompareIds((current) => toggleIdInList(current, planId, MAX_COMPARE_PLANS));
  }

  function clearCompare() {
    setCompareIds([]);
  }

  function updateSplitBetween(value: number) {
    setSplitBetween(clampSplitPeople(value));
  }

  return {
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
  };
}
