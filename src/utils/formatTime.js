import moment from 'moment';

export function formatTime(timestamp, type = 'default') {
  const now = moment();
  const inputTime = moment(timestamp);

  if (type === 'chat') {
    // If the timestamp is today, show time for the day
    if (now.isSame(inputTime, 'day')) {
      return `${inputTime.format('HH:mm')} Today`;
    }

    // If the timestamp is yesterday, show yesterday's date and time
    if (now.subtract(1, 'days').isSame(inputTime, 'day')) {
      return `${inputTime.format('HH:mm')} Yesterday`;
    }

    // If the timestamp is within the last week, show the day of the week and time
    if (now.subtract(6, 'days').isBefore(inputTime)) {
      return `${inputTime.format('dddd HH:mm')}`;
    }
  } else {
    // For other purposes
    // If the timestamp is today, show time for the day
    if (now.isSame(inputTime, 'day')) {
      return inputTime.format('HH:mm');
    }

    // If the timestamp is yesterday, show yesterday's date
    if (now.subtract(1, 'days').isSame(inputTime, 'day')) {
      return 'Yesterday';
    }

    // If the timestamp is within the last week, show the day of the week
    if (now.subtract(6, 'days').isBefore(inputTime)) {
      return inputTime.format('dddd');
    }
  }

  // Otherwise, show the date in short format
  return inputTime.format('DD/MM/YYYY');
}
