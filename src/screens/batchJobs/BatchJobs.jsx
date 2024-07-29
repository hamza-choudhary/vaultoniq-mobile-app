import {
  NoDataFound,
  PrimaryButton,
  RefreshController,
} from '@common/components';
import {useBatchJobs} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {findBatchJobTask} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet} from 'react-native';
import {BatchingItem} from './components/BatchingItem';
import {TimerButtons} from './components/TimerButtons';

export default function BatchJobs({route}) {
  const [taskIds, setTaskIds] = useState([]);
  const [isBatch, setIsBatch] = useState(false);
  const {screenName} = route.params;

  const {
    jobs: jobData,
    activeSessionUpdateHandler,
    refetch,
    isRefetching,
  } = useBatchJobs();
  const jobs = jobData[screenName] || [];

  function selectTaskHandler(taskId) {
    setTaskIds(prev => {
      if (prev.includes(taskId)) {
        return prev.filter(id => id !== taskId);
      }
      return [...prev, taskId];
    });
  }

  function resetTaskIds(status) {
    setTaskIds([]);
    setIsBatch(false);
    activeSessionUpdateHandler(screenName, taskIds, status);
  }

  function onRefresh() {
    refetch();
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={jobs}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <BatchingItem
            item={item}
            selectedJobs={taskIds}
            selectTaskHandler={selectTaskHandler}
            isSelected={taskIds.includes(
              findBatchJobTask(item.tasks, screenName)?.task_id,
            )}
            screenName={screenName}
          />
        )}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        ListEmptyComponent={<NoDataFound />}
      />
      {!isBatch && (
        <PrimaryButton
          title="BATCH"
          onPress={taskIds.length > 0 ? () => setIsBatch(true) : null}
        />
      )}
      {isBatch && (
        <TimerButtons taskIds={taskIds} resetTaskIds={resetTaskIds} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  list: {
    marginBottom: 8,
    flex: 1,
  },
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
