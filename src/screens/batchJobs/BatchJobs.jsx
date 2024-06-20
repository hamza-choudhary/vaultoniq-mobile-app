import {NoDataFound, PrimaryButton} from '@common/components';
import {useBatchJobs} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {findBatchJobTaskId} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, View} from 'react-native';
import {BatchingItem} from './components/BatchingItem';
import {TimerButtons} from './components/TimerButtons';

export default function BatchJobs({route}) {
  const [taskIds, setTaskIds] = useState([]);
  const [isBatch, setIsBatch] = useState(false);
  const {screenName} = route.params;

  const {jobs: jobData} = useBatchJobs();
  const jobs = jobData[screenName];

  if (jobs?.length === 0) {
    return <NoDataFound message={MESSAGES.NO_JOBS_FOUND} />;
  }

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
              findBatchJobTaskId(item.tasks, screenName),
            )}
            screenName={screenName}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
      {/* TODO: handle functionality for batching */}
      <View style={styles.button}>
        {!isBatch && (
          <PrimaryButton title="BATCH" onPress={() => setIsBatch(true)} />
        )}
        {isBatch && (
          <TimerButtons taskIds={taskIds} resetTaskIds={resetTaskIds} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
  },
  button: {
    marginTop: 5,
    width: '100%',
  },
});

BatchJobs.propTypes = {
  route: PropTypes.object,
};
