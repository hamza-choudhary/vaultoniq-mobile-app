import {ErrorMessage, NoDataFound} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {formatDurationFromTimeString, formatFullDateTime} from '@helpers';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export function PhaseDetail({showDetail = false, taskId}) {
  const {data: job} = useJobData();
  const jobId = job?.job_id;
  const {
    isError,
    isLoading,
    data: rawData,
  } = useGetQuery(
    QUERY_KEYS.GET_PHASE_DETAIL({jobId, taskId}),
    API_ENDPOINTS.GET_PHASE_DETAIL({jobId, taskId}),
    null,
    {enabled: showDetail && !!taskId && !!jobId},
  );

  if (!showDetail) {
    return null;
  }

  if (isError) {
    return <ErrorMessage message={MESSAGES.ERRORS.API} />;
  }

  if (isLoading) {
    return <ActivityIndicator size="small" color={COLORS.WHITE} />;
  }

  const workSessions = rawData?.data?.work_sessions || [];

  return (
    <FlatList
      data={workSessions}
      keyExtractor={item => item.id}
      renderItem={({item, index}) => (
        <DetailItem
          item={item}
          isLastItem={workSessions.length - 1 === index}
        />
      )}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={<NoDataFound containerStyle={styles.noData} />}
    />
  );
}

function DetailItem({item, isLastItem}) {
  const {
    started_at: startedAt,
    finished_at: finishedAt,
    time_spent: timeSpent,
  } = item;

  return (
    <View style={styles.container}>
      <View style={styles.dotContainer}>
        <View style={styles.dot} />
        {!isLastItem && <View style={styles.lineBorder} />}
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.h3}>
          Time spent: {formatDurationFromTimeString(timeSpent)}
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
        <View style={styles.separator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 15},
  dotContainer: {alignItems: 'center', overflow: 'hidden'},
  dot: {
    width: 16,
    height: 16,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 40,
  },
  lineBorder: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    borderStyle: 'dashed',
    borderRadius: 0.0001,
    gap: 10,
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
  noData: {height: 'auto'},
});

PhaseDetail.propTypes = {
  showDetail: PropTypes.bool,
  taskId: PropTypes.number,
  jobId: PropTypes.number,
};
DetailItem.propTypes = {
  item: PropTypes.object,
  isLastItem: PropTypes.bool,
};
