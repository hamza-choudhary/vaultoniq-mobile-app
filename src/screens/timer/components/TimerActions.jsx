import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  TIME_ACTION,
} from '@constants';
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
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/Ionicons';

export default function TimerActions() {
  const [action, setAction] = useState(TIME_ACTION.START);

  function submitHandler() {
    // if (isPending) {
    //   return
    // }
    const newAction =
      action === TIME_ACTION.START ? TIME_ACTION.STOP : TIME_ACTION.START;
    setAction(newAction);
    console.log(newAction);
  }

  let actionIcon = 'play';
  let gradientColor = COLORS.BAR_GREEN_GRADIENT;
  if (action === TIME_ACTION.STOP) {
    actionIcon = 'square';
    gradientColor = COLORS.BAR_RED_GRADIENT;
  }

  return (
    <View style={styles.container}>
      <View style={styles.btnContainer}>
        <TouchableOpacity style={styles.resetBtn}>
          <View style={styles.txtContainer}>
            <FontAwesome name="rotate-left" color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>Reset</Text>
            {true && <ActivityIndicator size="small" color={COLORS.WHITE} />}
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={submitHandler}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={gradientColor}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Icon name={actionIcon} color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>{action}</Text>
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
  },
  btnContainer: {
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
