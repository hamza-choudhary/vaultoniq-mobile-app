import {Dropdown, ErrorMessage, NoDataFound} from '@common/components';
import {
  ASSIST_STATUS,
  ASSISTED_JOB_REQUESTS_DROPDOWN,
  COLORS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import PropTypes from 'prop-types';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {RequestItem} from './RequestItem';

export function Requests({
  data = [],
  value = '',
  changeHandler,
  isError = false,
}) {
  let headerValue = 'All';
  if (value === ASSIST_STATUS.REJECTED) {
    headerValue = 'Declined';
  } else if (value === ASSIST_STATUS.PENDING) {
    headerValue = 'Pending';
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Assist Requests</Text>
      {isError ? (
        <ErrorMessage message={MESSAGES.ERRORS.API} />
      ) : (
        <>
          <View style={styles.header}>
            <Text style={[styles.h2, styles.headerText]}>{headerValue}</Text>
            <View style={styles.dropdownContainer}>
              <Dropdown
                data={ASSISTED_JOB_REQUESTS_DROPDOWN}
                value={value}
                changeHandler={changeHandler}
              />
            </View>
          </View>
          <FlatList
            data={data}
            keyExtractor={item => item.id}
            renderItem={({item}) => <RequestItem data={item} />}
            ListEmptyComponent={
              <NoDataFound containerStyle={styles.noDataFound} />
            }
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 10},
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.LARGE,
    fontWeight: '700',
  },
  h2: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    textTransform: 'capitalize',
  },
  headerText: {paddingVertical: 8},
  dropdownContainer: {width: '45%'},
  noDataFound: {height: 'auto', justifyContent: 'center', alignItems: 'center'},
});

Requests.propTypes = {
  data: PropTypes.array,
  value: PropTypes.string,
  changeHandler: PropTypes.func,
  isError: PropTypes.bool,
};
