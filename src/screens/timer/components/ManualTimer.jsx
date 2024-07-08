import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';

export function ManualTimer({setShowManualTimer}) {
  const [time, setTime] = useState({hours: '', minutes: '', seconds: ''});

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
    <View style={styles.container}>
      <View style={styles.inputContainer}>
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
            colors={COLORS.BAR_GREEN_GRADIENT}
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
