import {StyleSheet, Text, View} from 'react-native';
import ClipboardIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import StopWatchIcon from 'react-native-vector-icons/Octicons';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export default function TechPayBarChartInnerInfo(item, index) {
  const {data} = item;

  let icon = <StopWatchIcon name="stopwatch" color="#fff" size={26} />;
  let timeContent = `${data.time} hrs clocked`;
  if (index === 1) {
    icon = (
      <ClipboardIcon name="clipboard-text-outline" color="#fff" size={26} />
    );
    timeContent = `${data.time} hrs estimated $${data.time * data.ratePerHour}`;
  }

  const [rateInt, rateDecimal = '00'] = data.ratePerHour.toFixed(2).split('.');

  return (
    <View style={styles.container}>
      {icon}
      <View style={styles.txtContainer}>
        <Text style={styles.top}>$</Text>
        <Text style={[styles.rate, !index && styles.fontBold]}>{rateInt}.</Text>
        <Text style={[styles.top, !index && styles.fontBold]}>
          {rateDecimal}
        </Text>
        <Text style={styles.rate}>/</Text>
        <Text style={styles.hour}>hr</Text>
      </View>
      <Text style={styles.timeContent}>{timeContent}</Text>
    </View>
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
    fontSize: 18,
    // fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
    textAlignVertical: 'top',
  },
  rate: {
    fontSize: 30,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
  },
  hour: {
    fontSize: 17,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
    textAlignVertical: 'bottom',
  },
  fontBold: {
    fontFamily: FONTS.BOLD,
  },
  timeContent: {
    textAlign: 'center',
    color: COLORS.WHITE,
    // fontWeight: '300',
    fontFamily: FONTS.BASE,
    padding: hp(1.25),
  },
});
