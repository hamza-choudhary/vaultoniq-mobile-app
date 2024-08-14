import {COLORS, DEFAULT_BORDER_RADIUS, FONTS} from '@constants';
import {formatDurationFromTimeString, formatFullDateTime} from '@helpers';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

export function TimeLine({item, isLastItem}) {
  const {start_time: startTime, end_time: endTime, duration} = item;

  return (
    <View style={styles.timelineContainer}>
      <View style={styles.dotContainer}>
        <View style={styles.dot} />
        {!isLastItem && <View style={styles.lineBorder} />}
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.h3}>
            Time spent: {formatDurationFromTimeString(duration)}
          </Text>
          <TouchableOpacity style={styles.button}>
            <Icon name="edit" size={25} color={COLORS.ORANGE} />
          </TouchableOpacity>
        </View>
        <View style={styles.gap2}>
          {startTime && (
            <View style={styles.textContainer}>
              <Text style={styles.text}>{formatFullDateTime(startTime)}</Text>
              <Text style={styles.text}>started at</Text>
            </View>
          )}
          {endTime && (
            <View style={styles.textContainer}>
              <Text style={[styles.text, styles.textLight]}>
                {formatFullDateTime(endTime)}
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
  container: {
    padding: 10,
    backgroundColor: COLORS.BLACK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    marginVertical: 3,
    gap: 10,
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.LIGHT_GREY},
  h3: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.LIGHT_GREY,
    flex: 1,
  },
  timelineContainer: {flexDirection: 'row', gap: 15},
  dotContainer: {alignItems: 'center', overflow: 'hidden'},
  dot: {
    width: 16,
    height: 16,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 40,
  },
  lineBorder: {
    flex: 1,
    borderLeftWidth: 1,
    borderColor: COLORS.GREY,
    borderStyle: 'solid',
    gap: 10,
  },
  contentContainer: {gap: 8, flex: 1},
  textContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  textLight: {color: COLORS.LIGHT_GREY},
  separator: {
    borderBottomColor: COLORS.GREY,
    borderBottomWidth: 1,
    marginTop: 6,
    marginBottom: 12,
  },
  header: {flexDirection: 'row', justifyContent: 'space-between'},
  button: {
    height: 35,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

TimeLine.propTypes = {
  item: PropTypes.object,
  isLastItem: PropTypes.bool,
};
