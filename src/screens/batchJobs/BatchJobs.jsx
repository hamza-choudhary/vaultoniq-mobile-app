import {
  ErrorContainer,
  NoDataFound,
  PrimaryButton,
  RefreshController,
} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import {BatchingItem} from './components/BatchingItem';
import {TimerButtons} from './components/TimerButtons';

export default function BatchJobs({route}) {
  const [taskIds, setTaskIds] = useState([]);
  const [isBatch, setIsBatch] = useState(false);
  const {screenName} = route.params;
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    isRefetching,
    refetch,
    data: batchRawData,
  } = useGetQuery(
    QUERY_KEYS.GET_BATCH_JOBS({screenName}),
    API_ENDPOINTS.GET_BATCH_JOBS,
    {step: screenName},
  );

  function selectTaskHandler(taskId) {
    setTaskIds(prev => {
      if (prev.includes(taskId)) {
        return prev.filter(id => id !== taskId);
      }
      return [...prev, taskId];
    });
  }

  function resetTaskIds() {
    setTaskIds([]);
    setIsBatch(false);
    refetch();
  }

  function onRefresh() {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_BATCH_TOP_TABS,
      exact: true,
    });
    refetch();
  }
  const data = batchRawData?.data || [];

  if (isError) {
    return <ErrorContainer />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => `batch-job-item-${item.task_id}`}
        renderItem={({item}) => (
          <BatchingItem
            item={item}
            selectedJobs={taskIds}
            selectTaskHandler={selectTaskHandler}
            isSelected={taskIds.includes(item.task_id)}
            screenName={screenName}
          />
        )}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        ListEmptyComponent={!isLoading && <NoDataFound />}
        ListHeaderComponent={
          isLoading && <ActivityIndicator size="large" color={COLORS.WHITE} />
        }
      />
      {!isBatch && (
        <PrimaryButton
          title="BATCH"
          onPress={taskIds.length > 0 ? () => setIsBatch(true) : null}
        />
      )}
      {isBatch && (
        <TimerButtons
          taskIds={taskIds}
          resetTaskIds={resetTaskIds}
          screenName={screenName}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {color: COLORS.WHITE, fontFamily: FONTS.BOLD, fontSize: FONT_SIZE.LARGE},
  list: {marginBottom: 8, flex: 1},
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
});

BatchJobs.propTypes = {
  route: PropTypes.object,
};
