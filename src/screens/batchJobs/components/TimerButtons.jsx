import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants/ui';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

export function TimerButtons({selectedJobs, selectJobHandler}) {
  console.log(selectedJobs);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={COLORS.BAR_RED_GRADIENT}
          style={styles.gradient}>
          <View style={styles.txtContainer}>
            <Icon name="stop-outline" color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>Stop</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={COLORS.BAR_GREEN_GRADIENT}
          style={styles.gradient}>
          <View style={styles.txtContainer}>
            <Icon name="play-outline" color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>Start</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 4,
  },
  button: {
    flex: 1,
  },
  gradient: {
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
  },
  txtContainer: {
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

TimerButtons.propTypes = {
  selectedJobs: PropTypes.array,
  selectJobHandler: PropTypes.func,
};
