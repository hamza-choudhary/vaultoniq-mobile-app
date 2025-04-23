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

export function formatFullDateTime(dateTime) {
  const date = convertUTCDateToLocalDate(dateTime);

  const options = {
    weekday: 'short',
    month: 'short',
    year: 'numeric',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };

  return date.toLocaleString('en-US', options);
}

export function formatDateOnly(dateTime) {
  const date = new Date(dateTime);
  const options = {
    weekday: 'short',
    month: 'short',
    year: 'numeric',
    day: '2-digit',
  };

  return date.toLocaleString('en-US', options);
}

export function formatLocalTime(dateTime) {
  if (!dateTime) {
    return 'N/A';
  }
  const date = convertUTCDateToLocalDate(dateTime);
  const options = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };

  return date.toLocaleString('en-US', options);
}
export function formatDuration(time = '') {
  const [timeString] = time.split('.');
  const timeArr = timeString.split(/[ :]/);
  const [days = 0, hours = 0, minutes = 0, sec = 0] =
    timeArr.length === 3 ? [0, ...timeArr] : timeArr;

  const duration = [
    {value: parseInt(days, 10 || 0), unit: 'd'},
    {value: parseInt(hours, 10) || 0, unit: 'hr'},
    {value: parseInt(minutes, 10) || 0, unit: 'min'},
  ];

  return (
    duration
      .filter(({value, unit}) => value > 0)
      .map(({value, unit}) => `${value} ${unit}`)
      .join(' ') || `${parseInt(sec, 10 || 0)} sec`
  );
}

export function convertUTCDateToLocalDate(dateString) {
  // Check if the dateString already has a timezone (Z or ±HH:mm or ±HHmm or ±HH)
  const tzRegex = /(Z|([+-]\d{2}(:?\d{2})?))$/;
  if (!tzRegex.test(dateString)) {
    dateString += 'Z';
  }
  return new Date(dateString);
}
