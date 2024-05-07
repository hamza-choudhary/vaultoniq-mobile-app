import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import BackButton from '../../components/buttons/BackButton';
import AnalysisBarChart from '../../components/techpay/AnalysisBarChart';
import CarWorkDone from '../../components/techpay/CarWorkDone';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

const DUMMY_FETCH_WEEK = {
  additional: {
    hours: 18,
    rate: 990,
  },
  original: {
    hours: 52.75,
    rate: 2901.25,
  },
};
const DUMMY_FETCH_MONTHLY = {
  additional: {
    hours: 43,
    rate: 2365,
  },
  original: {
    hours: 202.5,
    rate: 11137.5,
  },
};

const DUMMY_CAR_WORK = [
  {id: 1, name: '2022 Chevrolet', hours: 9.75},
  {id: 2, name: '2018 Mercedez', hours: 8.25},
  {id: 3, name: '2017 Infiniti', hours: 7.5},
  {id: 4, name: '2023 Chevrolet'},
  {id: 5, name: '2022 GMC'},
  {id: 6, name: '2021 Hyundai', hours: 7.5},
  {id: 7, name: '2018 Audi', hours: 22},
  {id: 8, name: '205 Mustang', hours: 9.75},
  {id: 11, name: '2022 Chevrolet', hours: 9.75},
  {id: 12, name: '2018 Mercedez', hours: 8.25},
  {id: 13, name: '2017 Infiniti', hours: 7.5},
  {id: 14, name: '2023 Chevrolet'},
  {id: 15, name: '2022 GMC'},
  {id: 16, name: '2021 Hyundai', hours: 7.5},
  {id: 17, name: '2018 Audi', hours: 22},
  {id: 18, name: '205 Mustang', hours: 9.75},
];

export default function TechPayAnalysisScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.titleContainer}>
        <MCIcon name="car-multiple" size={30} color={COLORS.WHITE} />
        <Text style={styles.title}>All Vehicles</Text>
      </View>
      <View style={styles.spaceContainer}>
        <View style={styles.spaceItem}>
          <Text style={styles.heading}>This Week</Text>
        </View>
        <View style={styles.spaceItem} />
        <View style={styles.spaceItem}>
          <Text style={styles.heading}>This Month</Text>
        </View>
      </View>
      <View style={styles.container}>
        <View style={styles.flexItem}>
          <AnalysisBarChart data={DUMMY_FETCH_WEEK} />
        </View>
        <View style={styles.flexItem}>
          <CarWorkDone data={DUMMY_CAR_WORK} />
        </View>
        <View style={styles.flexItem}>
          <AnalysisBarChart data={DUMMY_FETCH_MONTHLY} />
        </View>
      </View>
      <View style={styles.btn}>
        <BackButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    flex: 1,
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  spaceContainer: {
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceItem: {
    flex: 1,
  },
  flexItem: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginVertical: 20,
  },
  heading: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
  },
  btn: {
    width: '30%',
    paddingVertical: hp(2),
  },
  flex1: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  title: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
});
