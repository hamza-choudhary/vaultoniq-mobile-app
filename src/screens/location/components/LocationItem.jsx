import {LoadingSpinner} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  LOCATION_SOURCE,
  MESSAGES,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePatchMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// import FastImage from 'react-native-fast-image';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import Fontisto from 'react-native-vector-icons/Fontisto';
import IonIcons from 'react-native-vector-icons/Ionicons';
import {ChangeLocation} from './ChangeLocation';

export function LocationItem({item, query}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownValue, setDropdownValue] = useState(item?.lot || '');
  const {isPending, mutate} = usePatchMutation(
    API_ENDPOINTS.PATCH_LOCATION(item?.job_id),
    successHandler,
    genericErrorHandler,
  );

  const queryClient = useQueryClient();
  const carName =
    item?.car?.year + ' ' + item?.car?.brand?.name + ' ' + item?.car?.model;

  function successHandler(data) {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_SEARCH({
        query: query.toLowerCase(),
        source: LOCATION_SOURCE,
      }),
      exact: true,
    });
    setDropdownValue(data.data.lot);
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_LOCATION_UPDATED});
  }

  function locationUpdateHandler({value}) {
    if (isPending || value === dropdownValue) {
      return;
    }
    mutate({payload: {lot: value}});
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => setShowDropdown(prev => !prev)}>
      <View style={styles.imageContainer}>
        {item?.cover_photo ? (
          <View/>
         // <FastImage
         //   source={{uri: item?.cover_photo}}
         //   style={styles.img}
         //   resizeMode={FastImage.resizeMode.cover}
         // />
        ) : (
          <View style={styles.itemsCenter}>
            <Fontisto size={60} color={COLORS.GREY} name="car" />
          </View>
        )}
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.contentHeader}>
          <Text style={styles.subtitle}>RO {item?.ro_number}</Text>
          <View style={styles.locationContainer}>
            <IonIcons
              name="location-sharp"
              size={FONT_SIZE.LARGE}
              color={COLORS.WHITE}
            />
            <Text style={styles.text}>{`${dropdownValue || 'N/A'}`}</Text>
          </View>
        </View>
        <Text
          numberOfLines={showDropdown ? undefined : 1}
          ellipsizeMode={showDropdown ? undefined : 'tail'}
          style={styles.text}>
          {carName}
        </Text>
        <ChangeLocation
          changeHandler={locationUpdateHandler}
          jobId={item?.job_id}
          showDropdown={showDropdown}
          value={dropdownValue}
        />
      </View>
      <LoadingSpinner isLoading={isPending} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    borderTopColor: COLORS.GREY,
    borderTopWidth: 1,
    paddingVertical: 12,
  },
  imageContainer: {
    height: hp(7.5),
    width: hp(7.5),
    borderRadius: DEFAULT_BORDER_RADIUS,
    overflow: 'hidden',
  },
  img: {width: '100%', height: '100%', objectFit: 'cover'},
  contentContainer: {flex: 1},
  contentHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  subtitle: {
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
  },
  locationContainer: {flexDirection: 'row', alignItems: 'center', gap: 7},
  text: {fontFamily: FONTS.BASE, color: COLORS.LIGHT_GREY},
});

LocationItem.propTypes = {
  item: PropTypes.object,
  query: PropTypes.string,
};
