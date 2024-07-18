import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/Ionicons';

export function DateInputField({label, value, onChange, ...props}) {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  function onConfirm(date) {
    setOpen(false);
    setDate(date);
    // onChange(date);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.input} onPress={() => setOpen(true)}>
        {/* FIXME: display only if date comes from reducer */}
        {date && <Text style={styles.date}>{date.getDate()}</Text>}
        <Icon name="calendar-outline" size={20} color={COLORS.WHITE} />
      </TouchableOpacity>
      <DatePicker
        modal
        mode="date"
        open={open}
        date={date}
        onConfirm={onConfirm}
        onCancel={() => setOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 6},
  label: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.GREY,
    fontSize: FONT_SIZE.MEDIUM,
  },
  input: {
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
    borderWidth: 1,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  date: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
  },
});

DateInputField.propTypes = {
  label: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
};
