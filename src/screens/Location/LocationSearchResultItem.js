import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AppDescription from '../../components/AppDescription';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MID_SPACING,
} from '../../utils/ui-constants';
import IonIcons from 'react-native-vector-icons/Ionicons';
const LocationSearchResultItem = ({data}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{uri: data?.imageUrl}} style={styles.img} />
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.contentHeader}>
          <Text style={styles.subtitle}>RO {data?.ro_number}</Text>
          <View style={styles.locationContainer}>
            <IonIcons
              name="location-outline"
              size={FONT_SIZE.LARGE}
              color={COLORS.WHITE}
            />
            <AppDescription description={`Lot ${data?.lot}`} />
          </View>
        </View>
        <AppDescription description={`${data?.model} ${data?.name}`} />
      </View>
    </View>
  );
};

export default LocationSearchResultItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginHorizontal: MID_SPACING,
  },

  imageContainer: {
    height: hp(7.5),
    width: hp(7.5),
    borderRadius: DEFAULT_BORDER_RADIUS,
    overflow: 'hidden',
  },

  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  contentContainer: {
    flex: 1,
  },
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

  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
});
