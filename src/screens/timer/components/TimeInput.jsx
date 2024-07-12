import {COLORS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export function TimeInput({setTime, time, isInputEmpty}) {
  function handleInputChange(name, value) {
    if (isNaN(+value)) {
      return;
    }
    if (
      (name === 'hours' && value.length <= 4) ||
      (name === 'minutes' && value.length <= 2) ||
      (name === 'seconds' && value.length <= 2)
    ) {
      setTime(prevState => ({
        ...prevState,
        [name]: value,
      }));
    }
  }

  return (
    <View style={[styles.inputContainer, isInputEmpty && styles.borderRed]}>
      <TextInput
        style={[styles.input, styles.largeFont]}
        keyboardType="numeric"
        value={time.hours}
        onChangeText={value => handleInputChange('hours', value)}
        placeholder="HH"
        maxLength={4}
        placeholderTextColor={COLORS.GREY}
      />
      <Text style={styles.largeFont}>:</Text>
      <TextInput
        style={[styles.input, styles.largeFont]}
        keyboardType="numeric"
        value={time.minutes}
        onChangeText={value => handleInputChange('minutes', value)}
        placeholder="MM"
        maxLength={2}
        placeholderTextColor={COLORS.GREY}
      />
      <Text style={styles.largeFont}>:</Text>
      <TextInput
        style={[styles.input, styles.largeFont]}
        keyboardType="numeric"
        value={time.seconds}
        onChangeText={value => handleInputChange('seconds', value)}
        placeholder="SS"
        maxLength={2}
        placeholderTextColor={COLORS.GREY}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
  },
  inputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderColor: COLORS.GREY,
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    backgroundColor: COLORS.BLACK,
  },
  input: {
    textAlign: 'center',
    minWidth: wp(20),
  },
  largeFont: {
    fontSize: hp(7),
    color: COLORS.WHITE,
  },
  borderRed: {
    borderColor: COLORS.RED,
    borderWidth: 1,
  },
});

TimeInput.propTypes = {
  time: PropTypes.object,
  setTime: PropTypes.func,
  isInputEmpty: PropTypes.bool,
};
