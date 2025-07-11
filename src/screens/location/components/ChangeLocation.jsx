import {Dropdown, ErrorMessage} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import PropTypes from 'prop-types';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {useMemo} from 'react';

export function ChangeLocation({showDropdown, jobId, changeHandler, value}) {
  const {
    isLoading,
    isError,
    data: rawData,
  } = useGetQuery(
    QUERY_KEYS.GET_LOCATION(jobId),
    API_ENDPOINTS.GET_LOCATION(jobId),
    null,
    {enabled: !!jobId && showDropdown},
  );

  const dropdownData = useMemo(() => {
    const data = rawData?.data?.choices || {};
    return Object.entries(data).map(([key, label]) => ({
      value: key,
      label: label,
    }));
  }, [rawData]);

  if (!showDropdown) {
    return null;
  }

  if (isError) {
    return (
      <View style={styles.error}>
        <ErrorMessage message={MESSAGES.ERRORS.API} />
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.itemsCenter}>
        <ActivityIndicator size="large" color={COLORS.WHITE} />
      </View>
    );
  }

  if (dropdownData.length === 0) {
    return (
      <View style={styles.error}>
        <Text style={styles.noDataText}>No locations available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.locationText}>change location</Text>
      <Dropdown
        data={dropdownData}
        value={value}
        changeHandler={changeHandler}
        search={false}
        placeholder="Select Lot"
        placeholderStyle={{color: COLORS.LIGHT_GREY}}
        iconColor={COLORS.LIGHT_GREY}
        selectedTextStyle={{color: COLORS.WHITE}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
    marginTop: 10,
  },
  locationText: {
    fontSize: FONT_SIZE.BASE_MD,
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  inputSearchStyle: {
    color: COLORS.WHITE,
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  itemsCenter: {justifyContent: 'center', alignItems: 'center', flex: 1},
  error: {marginTop: 10},
  noDataText: {
    fontSize: FONT_SIZE.BASE,
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
  },
});

ChangeLocation.propTypes = {
  showDropdown: PropTypes.bool,
  jobId: PropTypes.number,
  changeHandler: PropTypes.func,
  value: PropTypes.string,
};
