const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 2,
});

/** 35000 → "₦35,000.00" */
export function formatNaira(amount: number) {
  return naira.format(amount);
}
