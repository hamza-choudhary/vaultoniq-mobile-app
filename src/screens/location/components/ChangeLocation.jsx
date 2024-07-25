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

  const data = rawData?.data?.choices || {};
  const dropdownData = [];

  Object.entries(data).map(([key, label]) => {
    dropdownData.push({value: key, label: label});
  });

  return (
    <View style={styles.container}>
      <Text style={styles.locationText}>change location</Text>
      {isLoading ? (
        <ActivityIndicator
          style={styles.itemsCenter}
          size="large"
          color={COLORS.WHITE}
        />
      ) : (
        <Dropdown
          data={dropdownData}
          value={value}
          changeHandler={changeHandler}
          search={true}
          searchPlaceholder="Search"
          placeholder="Select Lot"
          inputSearchStyle={styles.inputSearchStyle}
          placeholderStyle={{color: COLORS.LIGHT_GREY}}
          iconColor={COLORS.LIGHT_GREY}
          selectedTextStyle={{color: COLORS.WHITE}}
        />
      )}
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
});

ChangeLocation.propTypes = {
  showDropdown: PropTypes.bool,
  jobId: PropTypes.number,
  changeHandler: PropTypes.func,
  value: PropTypes.string,
};
