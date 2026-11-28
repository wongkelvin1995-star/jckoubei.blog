export interface PlanRecord {
  id: string;
  brandSlug: string;
  brandName: string;
  planName: string;
  priceRaw: string;
  priceCny: number | null;
  cycle: string;
  months: number | null;
  quotaRaw: string;
  quotaGb: number | null;
  quotaPeriod: 'monthly' | 'total' | 'unknown';
  monthlyEquivRaw: string;
  perGbRaw: string;
  hasConflict: boolean;
}

export interface ComputedPlanCost {
  monthlyEquivCny: number | null;
  perGbCny: number | null;
  note: string;
}

/**
 * Computes transparent monthly equivalent and per-GB cost from verified plan fields.
 * - Monthly equivalent = total period payment / effective months (for recurring cycles > 0)
 * - Per-GB cost = total period payment / total available GB in that period
 * - Never fabricates values when quota or cycle has a documented conflict.
 */
export function computePlanCost(plan: PlanRecord): ComputedPlanCost {
  if (plan.hasConflict || plan.priceCny === null) {
    return {
      monthlyEquivCny:
        plan.months && plan.months > 0 && plan.priceCny !== null
          ? Number((plan.priceCny / plan.months).toFixed(2))
          : null,
      perGbCny: null,
      note: '口径存在冲突或缺少明确数值，不计算每GB成本',
    };
  }

  let monthlyEquivCny: number | null = null;
  if (plan.months !== null && plan.months > 0) {
    monthlyEquivCny = Number((plan.priceCny / plan.months).toFixed(2));
  }

  let perGbCny: number | null = null;
  if (plan.quotaGb !== null && plan.quotaGb > 0) {
    if (plan.quotaPeriod === 'monthly' && plan.months !== null && plan.months > 0) {
      const totalGb = plan.quotaGb * plan.months;
      perGbCny = Number((plan.priceCny / totalGb).toFixed(3));
    } else if (plan.quotaPeriod === 'total' && plan.cycle === '一次性') {
      perGbCny = Number((plan.priceCny / plan.quotaGb).toFixed(3));
    }
  }

  return {
    monthlyEquivCny,
    perGbCny,
    note:
      plan.cycle === '一次性'
        ? '一次性总量包，折合月费不适用'
        : perGbCny === null
          ? '周期或额度口径不明确，不计算每GB成本'
          : '按整期实付及明确周期总额度计算',
  };
}
