import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {stringToDate} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/Feather';

export function TimeInputField({label, value, onChange, ...props}) {
  const [open, setOpen] = useState(false);

  function onConfirm(dateValue) {
    setOpen(false);
    onChange(dateValue);
  }

  //FIXME: add function for string to time
  const date = stringToDate(value) || new Date();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.input} onPress={() => setOpen(true)}>
        {date && <Text style={styles.date}>{value}</Text>}
        <Icon name="clock" size={20} color={COLORS.WHITE} />
      </TouchableOpacity>
      <DatePicker
        modal
        mode="time"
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
});

TimeInputField.propTypes = {
  label: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
};
