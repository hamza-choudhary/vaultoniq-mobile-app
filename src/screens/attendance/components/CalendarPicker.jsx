import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import {useMemo} from 'react';
import {Calendar} from 'react-native-calendars';

export function CalendarPicker({today, selectedDay, onPress}) {
  const markedDates = useMemo(() => {
    return {
      [today]: {
        marked: true,
      },
      [selectedDay]: {
        selected: true,
        disableTouchEvent: true,
        selectedTextColor: 'white',
      },
    };
  }, [selectedDay, today]);

  return (
    <Calendar
      current={today}
      onDayPress={onPress}
      markedDates={markedDates}
      enableSwipeMonths={true}
      maxDate={today}
      theme={{
        calendarBackground: COLORS.BG_BASE,
        dayTextColor: COLORS.LIGHT_GREY,
        textDisabledColor: COLORS.GREY,
        todayTextColor: COLORS.LIGHT_BLUE,
        textDayFontWeight: '400',
        textMonthFontWeight: '600',
        monthTextColor: COLORS.LIGHT_BLUE,
      }}
    />
  );
}

CalendarPicker.propTypes = {
  today: PropTypes.string,
  selectedDay: PropTypes.string,
  onPress: PropTypes.func,
};
