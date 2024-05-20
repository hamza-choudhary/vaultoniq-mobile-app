import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import CarIcon from 'react-native-vector-icons/FontAwesome5';
import BackButton from '../../components/buttons/BackButton';
import TimeEstimationChart from '../../components/charts/timeEstimationChart/TimeEstimationChart';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

export default function TechPayScreen(params) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.heading}>
        <CarIcon name="car" color={COLORS.WHITE} size={FONT_SIZE.LARGE} />
        <Text style={styles.h1}>2023 Chevrolet Suburban</Text>
      </View>
      <TimeEstimationChart />
      <View style={styles.btn}>
        <BackButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: hp(2),
  },
  h1: {
    // fontWeight: 'bold',
    // fontSize: 23,
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  btn: {
    width: '30%',
    paddingVertical: hp(2),
  },
});
