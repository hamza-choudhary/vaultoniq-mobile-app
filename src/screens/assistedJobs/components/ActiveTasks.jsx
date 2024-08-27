import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {ErrorMessage, NoDataFound} from 'common/components';
import PropTypes from 'prop-types';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {TaskItem} from './TaskItem';

export function ActiveTasks({data = [], isError = false, apiParams}) {
  return (
    <View style={styles.container}>
      <Text style={styles.h2}>Active Tasks</Text>
      {isError ? (
        <ErrorMessage message={MESSAGES.ERRORS.API} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <TaskItem apiParams={apiParams} item={item} />
          )}
          ListEmptyComponent={<NoDataFound style={styles.noData} />}
          scrollEnabled={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 10},
  h2: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  noData: {height: 'auto', backgroundColor: 'transparent'},
});

ActiveTasks.propTypes = {
  data: PropTypes.array,
  isError: PropTypes.bool,
  apiParams: PropTypes.object,
};
