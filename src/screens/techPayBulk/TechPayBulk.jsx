import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import AnalysisBarChart from './components/AnalysisBarChart';
import CarWorkDone from './components/CarWorkDone';
import {useGetQuery} from '@services/networkRequestService';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {QUERY_KEYS} from '@services/queryKeys';
import {ErrorContainer, LoadingSpinner} from '@common/components';

export default function TechPayBulk() {
  const {data, isLoading, isError} = useGetQuery(
    QUERY_KEYS.GET_TECH_PAYMENTS,
    API_ENDPOINTS.GET_TECH_PAYMENTS,
  );

  const jobsData = data?.data?.jobs;
  const weeklyData = data?.data?.weekly;
  const monthlyData = data?.data?.monthly;

  if (isError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    return <LoadingSpinner isLoading={true} hasBackground={true} />;
  }

  // console.log('BTP data = ', data);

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
          <AnalysisBarChart data={weeklyData} type={'weekly'} />
        </View>
        <View style={styles.flexItem}>
          <CarWorkDone data={jobsData} />
        </View>
        <View style={styles.flexItem}>
          <AnalysisBarChart data={monthlyData} type={'monthly'} />
        </View>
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
