// محاسبه مبلغ = وزن × مظنه × (عیار ÷ 750)
export function calculateAmount(weight, price, purity = 750) {
  const w = parseFloat(weight) || 0;
  const p = parseFloat(price) || 0;
  const pure = parseFloat(purity) || 750;

  return Math.round((w * p * pure) / 750);
}
