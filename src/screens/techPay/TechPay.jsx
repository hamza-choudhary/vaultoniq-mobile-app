import {
  ErrorContainer,
  LoadingSpinner,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {isTechPayValid} from '@helpers';
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import CarIcon from 'react-native-vector-icons/FontAwesome5';
import TimeEstimationChart from './components/TimeEstimationChart';

export default function TechPay() {
  const {data, isLoading, isError, isRefetching, refetch} = useJobData();

  if (isError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    return <LoadingSpinner isLoading={true} hasBackground />;
  }

  if (!isTechPayValid(data.tech_pay)) {
    return <NoDataFound />;
  }

  function onRefresh() {
    refetch();
  }

  let carName = `${data?.car?.year} ${data?.car?.brand?.name} ${data?.car?.model}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }>
        <View style={styles.heading}>
          <CarIcon name="car" color={COLORS.WHITE} size={FONT_SIZE.LARGE} />
          <Text style={styles.h1} numberOfLines={1} ellipsizeMode="tail">
            {carName}
          </Text>
        </View>
        <TimeEstimationChart data={data?.tech_pay} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  container: {flex: 1, paddingHorizontal: 10},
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
    paddingRight: 25,
  },
  btn: {
    width: '30%',
    paddingVertical: hp(2),
  },
});
