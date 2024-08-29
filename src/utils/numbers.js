export function toTwoDecimal(num) {
  const number = parseFloat(num);
  if (isNaN(number)) {
    return 0;
  }
  return Math.abs(number.toFixed(2));
}
