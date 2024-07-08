import {COLORS, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function TimerDisplay({time}) {
  return <Text style={styles.text}>1232:46:12</Text>;
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONTS.FONT_600,
    fontSize: hp(8),
  },
});

TimerDisplay.propTypes = {
  time: PropTypes.number,
};
