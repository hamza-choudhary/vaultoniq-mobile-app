export function convertValueToLabel(value) {
  const words = value
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1));
  const label = words.join(' ');
  return label;
}
