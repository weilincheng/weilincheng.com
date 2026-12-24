export const ESTATE_TAX_THRESHOLD_USD = 60_000;
export const WITHHOLDING_US = 0.3;
export const WITHHOLDING_IE = 0.15;

export interface CalculatorInputs {
  principal: number;
  monthly: number;
  annualReturnPct: number;
  yieldPct: number;
  years: number;
}

export interface YearPoint {
  year: number;
  us: number;
  ie: number;
}

export interface CalculatorResult {
  dragUs: number;
  dragIe: number;
  netReturnUs: number;
  netReturnIe: number;
  endingUs: number;
  endingIe: number;
  taxSavings: number;
  contributed: number;
  series: YearPoint[];
  showEstateBanner: boolean;
}

function monthlyRate(annualNet: number): number {
  return Math.pow(1 + annualNet, 1 / 12) - 1;
}

function grow(
  principal: number,
  monthly: number,
  annualNet: number,
  years: number,
): { ending: number; yearly: number[] } {
  const rate = monthlyRate(annualNet);
  let balance = principal;
  const yearly = [balance];
  const months = Math.round(years * 12);

  for (let month = 1; month <= months; month += 1) {
    balance = balance * (1 + rate) + monthly;
    if (month % 12 === 0) {
      yearly.push(balance);
    }
  }

  if (months % 12 !== 0) {
    yearly.push(balance);
  }

  return { ending: balance, yearly };
}

export function clampInputs(raw: CalculatorInputs): CalculatorInputs {
  return {
    principal: Math.max(0, raw.principal),
    monthly: Math.max(0, raw.monthly),
    annualReturnPct: raw.annualReturnPct,
    yieldPct: Math.max(0, raw.yieldPct),
    years: Math.min(60, Math.max(1, Math.round(raw.years))),
  };
}

export function runCalculator(raw: CalculatorInputs): CalculatorResult {
  const inputs = clampInputs(raw);
  const annualReturn = inputs.annualReturnPct / 100;
  const yieldRate = inputs.yieldPct / 100;
  const dragUs = yieldRate * WITHHOLDING_US;
  const dragIe = yieldRate * WITHHOLDING_IE;
  const netReturnUs = annualReturn - dragUs;
  const netReturnIe = annualReturn - dragIe;

  const us = grow(inputs.principal, inputs.monthly, netReturnUs, inputs.years);
  const ie = grow(inputs.principal, inputs.monthly, netReturnIe, inputs.years);
  const contributed = inputs.principal + inputs.monthly * inputs.years * 12;
  const endingUs = us.ending;
  const endingIe = ie.ending;

  const series: YearPoint[] = us.yearly.map((value, index) => ({
    year: index,
    us: value,
    ie: ie.yearly[index] ?? value,
  }));

  const showEstateBanner =
    inputs.principal > ESTATE_TAX_THRESHOLD_USD ||
    endingUs > ESTATE_TAX_THRESHOLD_USD ||
    endingIe > ESTATE_TAX_THRESHOLD_USD;

  return {
    dragUs,
    dragIe,
    netReturnUs,
    netReturnIe,
    endingUs,
    endingIe,
    taxSavings: endingIe - endingUs,
    contributed,
    series,
    showEstateBanner,
  };
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPct(rate: number, digits = 2): string {
  return `${(rate * 100).toFixed(digits)}%`;
}
