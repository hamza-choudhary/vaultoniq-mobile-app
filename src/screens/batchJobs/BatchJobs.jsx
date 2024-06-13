import {NoDataFound, PrimaryButton} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {findBatchJobTaskId} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, View} from 'react-native';
import {BatchingItem} from './components/BatchingItem';
import {TimerButtons} from './components/TimerButtons';

export default function BatchJobs({route}) {
  const [taskIds, setTaskIds] = useState([]);
  const {jobs} = route.params;

  if (jobs.length === 0) {
    return <NoDataFound message={MESSAGES.NO_JOBS_FOUND} />;
  }

  //FIXME: reset setTaskIds array to [] once stop or start happens its color should also be of another color other than blue
  function selectJobHandler(jobId) {
    setTaskIds(prev => {
      if (prev.includes(jobId)) {
        return prev.filter(id => id !== jobId);
      }
      return [...prev, jobId];
    });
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
            selectJobHandler={selectJobHandler}
            isSelected={taskIds.includes(findBatchJobTaskId(item.tasks))}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
      {/* TODO: handle functionality for batching */}
      <View style={styles.button}>
        {/* <PrimaryButton title="BATCH" /> */}
        <TimerButtons
          selectedJobs={taskIds}
          selectJobHandler={selectJobHandler}
        />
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
