import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ClipboardIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import StopWatchIcon from 'react-native-vector-icons/Octicons';

export default function TechPayBarChartInnerInfo(item, index) {
  const {data} = item;
  let gradientColor = data.color ?? COLORS.BAR_BLACK_GRADIENT;
  let icon = (
    <StopWatchIcon
      name="stopwatch"
      color="#fff"
      size={data.time < 1 ? 20 : 26}
    />
  );
  let timeContent = `${data.time.toFixed(2)} hrs clocked`;
  if (index === 1) {
    icon = (
      <ClipboardIcon name="clipboard-text-outline" color="#fff" size={26} />
    );
    timeContent = `${data.time.toFixed(2)} hrs estimated $${data.payOut}`;
  }

  const [rateInt, rateDecimal = '00'] = data.ratePerHour.toFixed(2).split('.');

  return (
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      colors={gradientColor}
      style={styles.linearGradient}>
      <View style={styles.container}>
        {icon}
        <View style={styles.txtContainer}>
          <Text style={styles.top}>$</Text>
          <Text style={styles.rate}>{rateInt}.</Text>
          <Text style={styles.top}>{rateDecimal}</Text>
          <Text style={styles.rate}>/</Text>
          <Text style={styles.hour}>hr</Text>
        </View>
        <Text
          style={[
            styles.timeContent,
            !index && data.time < 1 && styles.lessMargin,
          ]}>
          {timeContent}
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  txtContainer: {
    flexDirection: 'row',
  },
  top: {
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
    textAlignVertical: 'top',
  },
  rate: {
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
  },
  hour: {
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
    textAlignVertical: 'bottom',
  },
  timeContent: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    padding: hp(1.25),
  },
  lessMargin: {
    paddingVertical: 0,
  },
  linearGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
});
