import {COLORS, FONT_SIZE, FONTS, PHASES_STATE} from '@constants';
import {formatDuration, formatFullDateTime} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {PhaseDetail} from './PhaseDetail';

export function PhaseItem({item, isLastItem}) {
  const [showDetail, setShowDetail] = useState(false);

  function handlePress() {
    setShowDetail(prev => !prev);
  }

  const {
    task_id: taskId,
    step_name: stepName,
    step_department: stepDepartment,
    started_at: startedAt,
    finished_at: finishedAt,
    worked_by: workedBy,
    progress_status: progressStatus,
    total_time_spent: totalTimeSpent,
  } = item;

  let dotColor = COLORS.BLACK;
  if (progressStatus === PHASES_STATE.FINISHED) {
    dotColor = COLORS.GREEN;
  } else if (progressStatus === PHASES_STATE.IN_PROGRESS) {
    dotColor = COLORS.BLUE;
  } else if (progressStatus === PHASES_STATE.PENDING) {
    dotColor = COLORS.ORANGE;
  } else if (progressStatus === PHASES_STATE.WAITING_FOR_START) {
    dotColor = COLORS.YELLOW;
  }

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <View style={styles.dotContainer}>
        <View style={[styles.dot, {backgroundColor: dotColor}]} />
        {!isLastItem && <View style={styles.lineBorder} />}
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.h2}>{`${stepName} (${stepDepartment})`}</Text>
        {progressStatus !== PHASES_STATE.PENDING && (
          <Text style={styles.h3}>Worked by: {workedBy}</Text>
        )}
        <Text style={[styles.text, styles.textLight]}>
          status: {progressStatus}
        </Text>
        <Text style={[styles.text, styles.textLight]}>
          Total time spent: {formatDuration(totalTimeSpent)}
        </Text>
        <View style={styles.gap2}>
          {startedAt && (
            <View style={styles.textContainer}>
              <Text style={styles.text}>{formatFullDateTime(startedAt)}</Text>
              <Text style={styles.text}>started at</Text>
            </View>
          )}
          {finishedAt && (
            <View style={styles.textContainer}>
              <Text style={[styles.text, styles.textLight]}>
                {formatFullDateTime(finishedAt)}
              </Text>
              <Text style={[styles.text, styles.textLight]}>finished at</Text>
            </View>
          )}
        </View>
        <PhaseDetail showDetail={showDetail} taskId={taskId} />
        <View style={styles.separator} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 15},
  dotContainer: {alignItems: 'center', overflow: 'hidden'},
  dot: {width: 16, height: 16, backgroundColor: COLORS.GREEN, borderRadius: 40},
  lineBorder: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    borderStyle: 'dashed',
    borderRadius: 0.0001,
  },
  contentContainer: {gap: 8, flex: 1},
  h2: {
    fontFamily: FONTS.FONT_600,
    fontWeight: '600',
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
  },
  h3: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.LIGHT_GREY,
  },
  textContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.GREY},
  textLight: {color: COLORS.LIGHT_GREY},
  separator: {
    borderBottomColor: COLORS.GREY,
    borderBottomWidth: 1,
    marginTop: 6,
    marginBottom: 12,
  },
  gap2: {gap: 3},
});

PhaseItem.propTypes = {
  item: PropTypes.object,
  isLastItem: PropTypes.bool,
};
