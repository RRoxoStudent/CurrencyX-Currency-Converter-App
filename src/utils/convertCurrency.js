export function convertCurrency(amount, rate) {
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || !rate) return "Valor inválido";
  return (parsedAmount * rate).toFixed(2);
}
