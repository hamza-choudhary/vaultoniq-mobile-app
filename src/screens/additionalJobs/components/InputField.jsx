import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TextInput, View} from 'react-native';

export function InputField({label, value, ...props}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        multiline
        style={styles.input}
        value={value}
        autoCapitalize="none"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 6, flex: 1},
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
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    flex: 1,
  },
});

InputField.propTypes = {
  label: PropTypes.string,
  value: PropTypes.any,
};
