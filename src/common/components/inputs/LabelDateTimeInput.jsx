import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {convertUTCDateToLocalDate, formatFullDateTime} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/Feather';

export function LabelDateTimeInput({
  label,
  value,
  onChange,
  isError,
  ...props
}) {
  const [open, setOpen] = useState(false);

  function onConfirm(dateValue) {
    setOpen(false);
    onChange(dateValue.toISOString());
  }
  const date = value ? convertUTCDateToLocalDate(value) : new Date();
  const hasError = isError && !value;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, hasError && styles.colorRed]}>{label}</Text>
      <TouchableOpacity
        style={[styles.input, hasError && styles.borderRed]}
        onPress={() => setOpen(true)}>
        <Text style={styles.date}>{value && formatFullDateTime(value)}</Text>
        <Icon name="clock" size={20} color={COLORS.WHITE} />
      </TouchableOpacity>
      <DatePicker
        modal
        mode="datetime"
        open={open}
        date={date}
        onConfirm={onConfirm}
        onCancel={() => setOpen(false)}
      />
      {hasError && <Text style={styles.error}>{label} is required</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 6},
  label: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.LIGHT_GREY,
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
  error: {fontFamily: FONTS.BASE, color: COLORS.RED, fontWeight: '500'},
  borderRed: {borderColor: COLORS.RED},
  colorRed: {color: COLORS.RED},
});

LabelDateTimeInput.propTypes = {
  label: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
  isError: PropTypes.bool,
};
