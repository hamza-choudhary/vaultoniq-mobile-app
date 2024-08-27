import {Dropdown, ErrorMessage, NoDataFound} from '@common/components';
import {
  ASSIST_STATUS,
  ASSISTED_JOB_REQUESTS_DROPDOWN,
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

import {RequestItem} from './RequestItem';

export function Requests({
  data = [],
  value = '',
  changeHandler,
  isError = false,
  noOfRequests = 0,
  refetch,
}) {
  const [showAccordion, setShowAccordion] = useState(false);
  let headerValue = 'All';
  if (value === ASSIST_STATUS.REJECTED) {
    headerValue = 'Declined';
  } else if (value === ASSIST_STATUS.PENDING) {
    headerValue = 'Pending';
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.titleContainer,
          showAccordion && styles.activeTitleContainer,
        ]}
        onPress={() => setShowAccordion(prev => !prev)}>
        <View style={styles.title}>
          <Text style={styles.h1}>Assistance Requests</Text>
          {noOfRequests > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{noOfRequests}</Text>
            </View>
          )}
        </View>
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
              renderItem={({item}) => (
                <RequestItem data={item} refetch={refetch} />
              )}
              ListEmptyComponent={
                <NoDataFound containerStyle={styles.noDataFound} />
              }
              showsVerticalScrollIndicator={false}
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
  title: {flexDirection: 'row'},
  badge: {
    backgroundColor: COLORS.RED,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  badgeText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.SMALL,
    fontWeight: 'bold',
    paddingHorizontal: 6,
  },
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

Requests.propTypes = {
  data: PropTypes.array,
  value: PropTypes.string,
  changeHandler: PropTypes.func,
  isError: PropTypes.bool,
  noOfRequests: PropTypes.number,
  refetch: PropTypes.func,
};
