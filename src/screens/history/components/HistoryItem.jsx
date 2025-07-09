import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
// import FastImage from 'react-native-fast-image';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Fontisto from 'react-native-vector-icons/Fontisto';
import IonIcons from 'react-native-vector-icons/Ionicons';

export function HistoryItem({item}) {
  const carName =
    item?.car?.year + ' ' + item?.car?.brand?.name + ' ' + item?.car?.model;

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {item?.cover_photo ? (
          <View/>
         // <FastImage
         //   source={{uri: item?.cover_photo}}
         //   style={styles.img}
         //   resizeMode={FastImage.resizeMode.cover}
          ///>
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
            <Text style={styles.text}>{`${item?.lot || 'N/A'}`}</Text>
          </View>
        </View>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.text}>
          {carName}
        </Text>
      </View>
    </View>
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

HistoryItem.propTypes = {
  item: PropTypes.object,
};
