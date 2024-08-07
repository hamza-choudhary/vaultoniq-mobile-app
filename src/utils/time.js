import {MICROSECOND} from '@constants';

export function convertTimeToMicroseconds(timeObject) {
  const {hours = '0', minutes = '0', seconds = '0'} = timeObject;
  const hoursInUs = +hours * 60 * 60 * MICROSECOND || 0;
  const minutesInUs = +minutes * 60 * MICROSECOND || 0;
  const secondsInUs = +seconds * MICROSECOND || 0;

  return hoursInUs + minutesInUs + secondsInUs;
}

export function convertTimeFromMicroseconds(microseconds) {
  const hours = Math.floor(+microseconds / (60 * 60 * MICROSECOND));
  const remainingAfterHours = +microseconds % (60 * 60 * MICROSECOND);

  const minutes = Math.floor(remainingAfterHours / (60 * MICROSECOND));
  const remainingAfterMinutes = remainingAfterHours % (60 * MICROSECOND);

  const seconds = Math.floor(remainingAfterMinutes / MICROSECOND);

  return {
    hours: hours.toString() || '0',
    minutes: minutes.toString() || '0',
    seconds: seconds.toString() || '0',
  };
}

export function convertTimeToTwoDigit(value) {
  return value < 10 ? `0${value}` : `${value}`;
}

export function convertTimeToObject(timeString) {
  if (!timeString) {
    return {hours: 0, minutes: 0, seconds: 0};
  }

  const [hours = 0, minutes = 0, seconds = 0] = timeString
    .split(':')
    .map(Number);

  return {
    hours,
    minutes,
    seconds: Math.floor(seconds),
  };
}
