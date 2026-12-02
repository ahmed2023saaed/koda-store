export function formatCurrency(amount, currency = "EGP", locale = "en-US") {
  const value = Number(amount || 0);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

export default formatCurrency;