import {ErrorMessage, NoDataFound} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import AntIcon from 'react-native-vector-icons/AntDesign';
import EntypoIcon from 'react-native-vector-icons/Entypo';
import {TaskItem} from './TaskItem';

export function ActiveTasks({data = [], isError = false, refetch}) {
  const [showAccordion, setShowAccordion] = useState(true);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.titleContainer,
          showAccordion && styles.activeTitleContainer,
        ]}
        onPress={() => setShowAccordion(prev => !prev)}>
        <Text style={styles.h1}>Active Tasks</Text>
        <AntIcon
          name={showAccordion ? 'upcircle' : 'downcircle'}
          size={20}
          color={COLORS.LIGHT_GREY}
        />
      </TouchableOpacity>
      {showAccordion &&
        (isError ? (
          <ErrorMessage message={MESSAGES.ERRORS.API} />
        ) : (
          <>
            <FlatList
              data={data}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <TaskItem refetch={refetch} item={item} />
              )}
              ListEmptyComponent={
                <NoDataFound containerStyle={styles.noData} />
              }
              scrollEnabled={false}
            />
            <TouchableOpacity
              style={styles.showLessBtn}
              onPress={() => setShowAccordion(false)}>
              <EntypoIcon name="chevron-up" color={COLORS.BLUE} size={20} />
              <Text style={styles.showLessText}>Show Less</Text>
            </TouchableOpacity>
          </>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 10},
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.BLACK,
    padding: 12,
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  activeTitleContainer: {backgroundColor: 'transparent', paddingHorizontal: 0},
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.LARGE,
    fontWeight: '700',
  },
  noData: {height: 'auto', backgroundColor: 'transparent'},
  showLessBtn: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 10,
    width: '40%',
    alignSelf: 'flex-end',
    padding: 6,
  },
  showLessText: {
    color: COLORS.BLUE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    fontWeight: '600',
  },
});

ActiveTasks.propTypes = {
  data: PropTypes.array,
  isError: PropTypes.bool,
  refetch: PropTypes.func,
};
