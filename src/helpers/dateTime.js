export function dateToString(dateString) {
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
}

export function stringToDate(dateString) {
  if (!dateString) {
    return null;
  }
  const [year, month, day] = dateString.split('-');
  return new Date(Date.UTC(year, month - 1, day));
}
