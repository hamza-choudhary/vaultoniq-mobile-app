import {COLORS, FONTS} from '@constants';
import {convertTimeFromMicroseconds, convertTimeToTwoDigit} from '@utils';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function TimerDisplay({localTime}) {
  const timeObj = convertTimeFromMicroseconds(localTime);

  const hours = convertTimeToTwoDigit(timeObj.hours);
  const minutes = convertTimeToTwoDigit(timeObj.minutes);
  const seconds = convertTimeToTwoDigit(timeObj.seconds);

  return (
    <Text style={styles.text}>
      {hours}:{minutes}:{seconds}
    </Text>
  );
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
  localTime: PropTypes.number,
};
