import {COLORS, FONTS, MID_BORDER_RADIUS} from '@constants';
import {isIOS} from '@utils';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export default function InputItem({
  label,
  placeholder,
  secureTextEntry,
  value,
  onChange,
}) {
  return (
    <View style={styles.inputItem}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        style={styles.input}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputItem: {
    gap: 5,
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
    paddingHorizontal: '4%',
    paddingVertical: isIOS() ? '6%' : '3%',
    fontFamily: FONTS.BASE,
    color: COLORS.BG_DARK,
  },
});

InputItem.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  secureTextEntry: PropTypes.bool,
  value: PropTypes.string,
  onChange: PropTypes.func,
};
