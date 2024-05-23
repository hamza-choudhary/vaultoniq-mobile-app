import {COLORS, FONTS, MID_BORDER_RADIUS} from '@constants';
import PropTypes from 'prop-types';
import {SafeAreaView, StyleSheet, Text, TextInput} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export default function InputItem({
  label,
  placeholder,
  secureTextEntry,
  value,
  onChange,
}) {
  return (
    <SafeAreaView style={styles.inputItem}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        style={styles.input}
        secureTextEntry={secureTextEntry}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  inputItem: {
    gap: 5,
    width: '100%',
  },
  inputLabel: {
    fontSize: hp(1.9),
    fontWeight: '600',
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
  },
  input: {
    backgroundColor: COLORS.WHITE,
    borderRadius: MID_BORDER_RADIUS,
    padding: '4%',
    fontFamily: FONTS.BASE,
    color: COLORS.BG_DARK,
    textAlignVertical: 'bottom',
  },
});

InputItem.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  secureTextEntry: PropTypes.text,
  value: PropTypes.string,
  onChange: PropTypes.func,
};
