import {COLORS, FONTS, MICROSECOND} from '@constants';
import {convertTimeFromMicroseconds} from '@utils';
import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {StyleSheet, Text} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function TimerDisplay({time}) {
  const [localTime, setLocalTime] = useState(time.timeSpent);

  useEffect(() => {
    //? update localTime whenever time changes
    setLocalTime(time.timeSpent);

    if (time.hasActiveSession) {
      const intervalId = setInterval(() => {
        setLocalTime(prev => +prev + MICROSECOND);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [time]);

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
  time: PropTypes.object,
};
