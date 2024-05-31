import {ItemSeparator} from '@common/components';
import {FONT_SIZE, FONTS} from '@constants/ui';
import {View, Text, StyleSheet} from 'react-native';
import {Svg, Line} from 'react-native-svg';

const TimelineItem = ({item, isLast}) => {
  return (
    <View
      style={[
        styles.timelineItem,
        !item.originalDate && styles.timelineItemSmall,
      ]}>
      <View style={styles.leftContainer}>
        <View style={styles.indicatorContainer}>
          <View style={[styles.indicator, {backgroundColor: item.color}]} />
          {!isLast && (
            <View
              style={[
                styles.dashedLine,
                !item.originalDate && styles.dashedLineSmall,
              ]}
            />
          )}
        </View>
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{item.title}</Text>
        {item.originalDate && (
          <View style={styles.dateContainer}>
            <Text style={styles.date}>{item.originalDate}</Text>
            <Text style={styles.date}>Original</Text>
          </View>
        )}
        {item.actualDate && (
          <View style={styles.dateContainer}>
            <Text style={styles.status}>{item.actualDate}</Text>
            <Text style={styles.status}>Actual</Text>
          </View>
        )}
        <ItemSeparator />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  timelineItem: {
    flexDirection: 'row',
    paddingVertical: 10,
    // marginVertical: 10,
    height: 80,
    alignItems: 'flex-start',
  },
  timelineItemSmall: {
    height: 60,
  },
  leftContainer: {
    alignItems: 'center',
    // width: 40,
  },
  indicatorContainer: {
    alignItems: 'center',
  },
  indicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 2,
  },
  dashedLine: {
    width: 0,
    height: 77,
    borderStyle: 'dashed',
    borderLeftWidth: 1,
    borderLeftColor: 'gray',
  },
  dashedLineSmall: {
    height: 55,
  },
  contentContainer: {
    paddingLeft: 20,
    // backgroundColor: 'teal',
    flex: 1,
  },
  title: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.BASE_MD,
    color: 'white',
  },
  date: {
    color: 'gray',
  },
  status: {
    color: 'white',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default TimelineItem;
