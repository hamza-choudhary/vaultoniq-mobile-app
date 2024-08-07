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
  const date = new Date(dateTime);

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

export function formatDurationFromTimeString(time) {
  const [hours, minutes, seconds] = time.split(':');
  const [intSeconds] = seconds.split('.');

  return `${Number(hours)}:${Number(minutes)}:${Number(intSeconds)}`;
}

function convertUTCDateToLocalDate(dateString) {
  return new Date(dateString.endsWith('Z') ? dateString : dateString + 'Z');
}
