import {COLORS} from '@constants/ui';
import {StyleSheet, TextInput} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const formatTime = value => (value < 10 ? `0${value}` : value);

const InputItem = ({value, onChangeText}) => {
  return (
    <TextInput
      keyboardType={'numeric'}
      defaultValue={'00'}
      value={formatTime(value)}
      style={styles.manualTimeInput}
      onChangeText={onChangeText}
    />
  );
};

export default InputItem;

const styles = StyleSheet.create({
  manualTimeInput: {
    fontSize: hp(11),
    color: COLORS.WHITE,
    flex: 1,
  },
});
