import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TextInput, View} from 'react-native';

export function LabelInputField({
  label = '',
  value = '',
  isError,
  labelStyle,
  style,
  ...props
}) {
  const hasError = isError && !value;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, labelStyle, hasError && styles.colorRed]}>
        {label}
      </Text>
      <TextInput
        style={[styles.input, style, hasError && styles.borderRed]}
        value={value}
        autoCapitalize="none"
        autoCorrect={false}
        {...props}
      />
      {hasError && <Text style={styles.error}>{label} is required</Text>}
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
  error: {
    fontFamily: FONTS.BASE,
    color: COLORS.RED,
    fontWeight: '500',
    textTransform: 'lowercase',
  },
  borderRed: {borderColor: COLORS.RED, borderWidth: 1},
  colorRed: {color: COLORS.RED},
});

LabelInputField.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string,
  isError: PropTypes.bool,
  labelStyle: PropTypes.object,
  style: PropTypes.object,
};
