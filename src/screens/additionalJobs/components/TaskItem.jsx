import {Button, NoDataFound} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {formatDurationFromTimeString} from '@helpers';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {TimeLine} from './TimeLine';

export function TaskItem({item}) {
  const [showDetail, setShowDetail] = useState(false);

  //FIXME: fetch data here

  const {description, total_time_spent: timeSpent, entries} = item;
  const workEntries = entries ?? [];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => setShowDetail(prev => !prev)}>
      <Text
        style={styles.text}
        numberOfLines={showDetail ? undefined : 1}
        ellipsizeMode={showDetail ? undefined : 'tail'}>
        {description}
      </Text>
      <Text style={styles.h2}>
        Total time spent: {formatDurationFromTimeString(timeSpent)}
      </Text>
      {showDetail && (
        <>
          <FlatList
            data={workEntries}
            keyExtractor={workItem => workItem.id}
            renderItem={({item: workItem, index}) => (
              <TimeLine
                item={workItem}
                isLastItem={workEntries.length - 1 === index}
              />
            )}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<NoDataFound containerStyle={styles.noData} />}
          />
          <View style={styles.btnContainer}>
            <Button contentContainerStyle={styles.buttonContent}>
              <Text style={styles.buttonText}>Edit</Text>
            </Button>
            <Button
              gradientColor={COLORS.BLUE_GRADIENT}
              contentContainerStyle={styles.buttonContent}>
              <Text style={styles.buttonText}>Add Entry</Text>
            </Button>
          </View>
        </>
      )}
    </TouchableOpacity>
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
  h2: {
    fontFamily: FONTS.FONT_600,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.LIGHT_GREY,
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-end',
  },
  buttonContent: {paddingVertical: 10, paddingHorizontal: 10, width: 120},
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '400', color: COLORS.WHITE},
});

TaskItem.propTypes = {
  item: PropTypes.object,
};
