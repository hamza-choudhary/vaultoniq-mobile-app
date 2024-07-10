import {COLORS, FONTS} from '@constants';
import {convertTimeFromMicroseconds} from '@utils';
import PropTypes from 'prop-types';
import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function TimerDisplay({localTime}) {
  const timeObj = convertTimeFromMicroseconds(localTime);

  return (
    <Text style={styles.text}>
      {timeObj.hours}:{timeObj.minutes}:{timeObj.seconds}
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
