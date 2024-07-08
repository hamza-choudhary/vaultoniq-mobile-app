import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {TimeInput} from './TimeInput';

export function ManualTimer({setShowManualTimer}) {
  const [time, setTime] = useState({hours: '', minutes: '', seconds: ''});

  return (
    <View style={styles.container}>
      <TimeInput time={time} setTime={setTime} />
      <View style={styles.btnContainer}>
        <TouchableOpacity
          style={styles.resetBtn}
          onPress={() => setShowManualTimer(false)}>
          <View style={styles.txtContainer}>
            <AntDesign name="left" color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>Back</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={COLORS.BLUE_GRADIENT}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Text style={styles.btnTxt}>save</Text>
              {true && <ActivityIndicator size="small" color={COLORS.WHITE} />}
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
  },
  btnContainer: {
    marginTop: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionBtn: {
    flex: 1,
  },
  resetBtn: {
    flex: 0.6,
  },
  gradient: {
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
    textTransform: 'capitalize',
  },
  txtContainer: {
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

ManualTimer.propTypes = {
  setShowManualTimer: PropTypes.func,
};
