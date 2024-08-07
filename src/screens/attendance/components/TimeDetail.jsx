import {NoDataFound} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {
  formatDateOnly,
  formatDurationFromTimeString,
  formatLocalTime,
} from '@helpers';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export function TimeDetail({data, selectedDate, isLoading}) {
  if (isLoading) {
    return <ActivityIndicator color={COLORS.WHITE} size="small" />;
  }

  const timeSessions = data?.clock_entries || [];
  const totalTimeSpent = data?.total_time_spent;

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.h1}>{formatDateOnly(selectedDate)}</Text>
        {totalTimeSpent && (
          <Text style={styles.h2}>
            Total Time: {formatDurationFromTimeString(totalTimeSpent)}
          </Text>
        )}
      </View>
      <FlatList
        data={timeSessions}
        keyExtractor={item => item.id}
        renderItem={({item}) => <TimeDetailItem item={item} />}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        ListEmptyComponent={<NoDataFound />}
      />
    </View>
  );
}

function TimeDetailItem({item}) {
  const {clock_in: clockIn, clock_out: clockOut, duration} = item;

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.time}>
          <View style={styles.dotContainer}>
            <View style={styles.dot} />
            <View style={styles.lineBorder} />
          </View>
          <View style={styles.contentContainer}>
            <Text style={[styles.text, styles.fontBold, styles.width30]}>
              Clock in:
            </Text>
            <Text style={styles.text}>{formatLocalTime(clockIn)}</Text>
          </View>
        </View>
        <View style={styles.time}>
          <View style={styles.dotContainer}>
            <View style={styles.dot} />
          </View>
          <View style={styles.contentContainer}>
            <Text style={[styles.text, styles.fontBold, styles.width30]}>
              Clock out:
            </Text>
            <Text style={styles.text}>{formatLocalTime(clockOut)}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.h2}>
        Time spent: {formatDurationFromTimeString(duration)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: COLORS.BLACK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    marginVertical: 3,
  },
  dotContainer: {alignItems: 'center', overflow: 'hidden'},
  dot: {
    width: 14,
    height: 14,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 40,
  },
  contentContainer: {flex: 1, height: 40, flexDirection: 'row'},
  lineBorder: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.GREY,
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.LIGHT_GREY},
  fontBold: {fontWeight: '600'},
  time: {flexDirection: 'row', gap: 10, justifyContent: 'center'},
  h2: {
    fontFamily: FONTS.FONT_600,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.LIGHT_GREY,
  },
  h1: {
    fontFamily: FONTS.FONT_600,
    fontWeight: 'bold',
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    marginBottom: 8,
  },
  width30: {width: '26%'},
  header: {marginBottom: 8},
});

TimeDetail.propTypes = {
  selectedDate: PropTypes.string,
  data: PropTypes.object,
  isLoading: PropTypes.bool,
};
TimeDetailItem.propTypes = {
  item: PropTypes.object,
};
