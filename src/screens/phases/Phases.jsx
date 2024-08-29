import {
  ErrorContainer,
  LoadingSpinner,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {formatDateOnly} from '@helpers';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {PhaseItem} from './components/PhaseItem';

export default function Phases() {
  const {
    isLoading: jobIsLoading,
    data: job,
    isError: jobHasError,
  } = useJobData();

  const {
    data,
    isError: phasesHasError,
    isLoading: phasesIsLoading,
    isRefetching,
    refetch,
  } = useGetQuery(
    QUERY_KEYS.GET_PHASES(job?.job_id),
    API_ENDPOINTS.GET_PHASES(job?.job_id),
    null,
    {enabled: !!job?.job_id},
  );

  if (jobHasError || phasesHasError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  const phasesData = data?.data?.results || [];
  const vehicleOut = phasesData?.length ? phasesData[0]?.vehicle_out : '';

  return (
    <SafeAreaView style={styles.safeArea}>
      <LoadingSpinner isLoading={jobIsLoading || phasesIsLoading} />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.h1}>Vehicle Out</Text>
          <Text style={styles.h1}>
            {vehicleOut ? formatDateOnly(vehicleOut) : 'N/A'}
          </Text>
        </View>
        <FlatList
          data={phasesData}
          keyExtractor={item => item.task_id}
          renderItem={({item, index}) => (
            <PhaseItem
              item={item}
              isLastItem={phasesData.length - 1 === index}
            />
          )}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshController
              refreshing={isRefetching}
              onRefresh={onRefresh}
            />
          }
          ListEmptyComponent={<NoDataFound />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  container: {flex: 1, padding: 10, paddingTop: 20},
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GREY,
    paddingBottom: 10,
    marginBottom: 25,
  },
  h1: {
    fontFamily: FONTS.FONT_700,
    fontWeight: '700',
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
  },
});
