export function isTechPayValid(data) {
  if (!data) {
    return false;
  }

  const requiredFields = [
    'hourly_pay',
    'time_spent',
    'estimated_time',
    'estimated_payout',
    'current_pay',
  ];

  return requiredFields.every(field => data[field]);
}
