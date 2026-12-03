export interface FormattableMoney {
  amountMinor: bigint | number | string;
  currency: string;
}

export function formatMoney(value: FormattableMoney, locale = "en-IN"): string {
  const amount = Number(value.amountMinor) / 100;
  if (!Number.isFinite(amount)) throw new Error("Invalid monetary amount");

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: value.currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
