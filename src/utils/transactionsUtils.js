export function calculateAmountFromMazane({ weight, purity, mazane }) {
  const weightGr = parseFloat(weight || 0);
  const pure = parseFloat(purity || 0);
  const mazaneVal = parseFloat(mazane || 0);

  if (!weightGr || !pure || !mazaneVal) return "";

  const pricePerGram = (mazaneVal / 4.3318) * (pure / 750);
  return Math.round(weightGr * pricePerGram);
}
