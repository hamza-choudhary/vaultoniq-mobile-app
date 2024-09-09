import {ErrorContainer, LoadingSpinner} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {useFocusEffect} from '@react-navigation/native';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {useCallback, useRef} from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import AnalysisBarChart from './components/AnalysisBarChart';
import {CompletedJobs} from './components/CompletedJobs';

export default function TechPayBulk() {
  const {
    data: rawData,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetQuery(
    QUERY_KEYS.GET_TECH_PAYMENTS,
    API_ENDPOINTS.GET_TECH_PAYMENTS,
  );

  const jobsData = rawData?.data?.jobs || [];
  const weeklyData = rawData?.data?.weekly || {};
  const monthlyData = rawData?.data?.monthly || {};

  const firstTimeRef = useRef(true);

  useFocusEffect(
    useCallback(() => {
      if (firstTimeRef.current) {
        firstTimeRef.current = false;
        return;
      }

      refetch();
    }, [refetch]),
  );

  if (isError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    return <LoadingSpinner isLoading={true} hasBackground={true} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainContainer}>
        <View style={styles.header}>
          <MCIcon name="car-multiple" size={30} color={COLORS.WHITE} />
          <Text style={styles.title}>All Vehicles</Text>
        </View>
        <View style={styles.container}>
          <View style={styles.flexItem}>
            <Text style={styles.h2}>This Week</Text>
            <AnalysisBarChart data={weeklyData} />
          </View>
          <View style={styles.flexItem}>
            <Text />
            <CompletedJobs data={jobsData} />
          </View>
          <View style={styles.flexItem}>
            <Text style={styles.h2}>This Month</Text>
            <AnalysisBarChart data={monthlyData} />
          </View>
        </View>
      </View>
      <LoadingSpinner style={styles.loadingSpinner} isLoading={isRefetching} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {backgroundColor: COLORS.BG_BASE, flex: 1},
  mainContainer: {flex: 1, padding: 10, gap: 15},
  container: {flex: 1, flexDirection: 'row', justifyContent: 'space-between'},
  flexItem: {flex: 1, gap: 10},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  h2: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  title: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
  loadingSpinner: {zIndex: -1},
});
