import {
  AppTitle,
  ErrorContainer,
  ItemSeparator,
  LoadingSpinner,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, MID_SPACING, XSM_SPACING} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {FlatList, SafeAreaView, StyleSheet} from 'react-native';
import QCItem from './components/QCItem';

export default function QualityControl() {
  const {data, isLoading: jobIsLoading, isError: jobHasError} = useJobData();
  const taskId = data?.task_id;

  const {
    data: qcRawData,
    isLoading: qcIsLoading,
    isRefetching,
    refetch,
  } = useGetQuery(
    QUERY_KEYS.GET_QUALITY_CHECKLIST(taskId),
    API_ENDPOINTS.GET_QUALITY_CHECKLIST(taskId),
    {},
    {enabled: !!taskId},
  );

  if (jobHasError) {
    return <ErrorContainer />;
  }

  const qcData = qcRawData?.data || {};
  const qcList = qcData?.items || [];

  function onRefresh() {
    refetch();
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppTitle title={'QC Checklist'} />
      <ItemSeparator />
      <FlatList
        data={qcList}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => (
          <QCItem item={item} taskId={taskId} qcId={qcData.id} index={index} />
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        ListEmptyComponent={<NoDataFound />}
      />
      <LoadingSpinner isLoading={jobIsLoading || qcIsLoading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: XSM_SPACING,
    paddingVertical: MID_SPACING,
  },
});
