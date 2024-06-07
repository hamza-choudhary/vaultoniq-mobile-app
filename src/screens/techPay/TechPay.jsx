import {ErrorContainer, LoadingSpinner, NoDataFound} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import CarIcon from 'react-native-vector-icons/FontAwesome5';
import TimeEstimationChart from './components/TimeEstimationChart';

export default function TechPay() {
  const {data, isLoading, isError} = useJobData();

  if (isError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    return <LoadingSpinner style={styles.LoadingSpinner} isLoading={true} />;
  }

  if (!isDataValid(data.tech_pay)) {
    return <NoDataFound />;
  }

  let carName = `${data?.car?.year} ${data?.car?.brand?.name} ${data?.car?.model}`;
  carName = carName.length > 26 ? carName.substring(0, 26) + '...' : carName;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.heading}>
        <CarIcon name="car" color={COLORS.WHITE} size={FONT_SIZE.LARGE} />
        <Text style={styles.h1}>{carName}</Text>
      </View>
      <TimeEstimationChart data={data?.tech_pay} />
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
    fontSize: FONT_SIZE.LARGE,
    fontFamily: FONTS.BOLD,
    color: COLORS.WHITE,
  },
  btn: {
    width: '30%',
    paddingVertical: hp(2),
  },
  LoadingSpinner: {
    backgroundColor: COLORS.BG_BASE,
  },
});

function isDataValid(data) {
  if (!data) {
    return false;
  }

  const requiredFields = [
    'hourly_pay',
    'time_spent',
    'estimated_time',
    'estimated_payout',
    'current_pay',
  ];

  return requiredFields.every(field => data[field]);
}
