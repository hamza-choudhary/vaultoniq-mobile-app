import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../../utils/ui-constants';
import PhotosScreenImageContainer from './PhotosScreenImageContainer';
const ExteriorSection = props => {
  return (
    <View style={styles.exteriorContainer}>
      <Text style={styles.sectionTitle}>Exterior</Text>
      <View style={styles.imagesContainer}>
        <View style={styles.col1}>
          <PhotosScreenImageContainer label={'left front'} />
          <PhotosScreenImageContainer
            label={'left fender'}
            image={{
              uri: 'https://media.npr.org/assets/img/2021/06/08/20210607_184450-2e240569e1dc66bcff31f74bc88fb1d5c301686b.jpg',
            }}
          />
          <PhotosScreenImageContainer
            label={'left'}
            image={{
              uri: 'https://c8.alamy.com/comp/2C5TTDN/car-crash-air-bags-fired-close-up-car-accident-side-view-of-wrecked-car-destroyed-vehicle-from-high-speed-collision-2C5TTDN.jpg',
            }}
          />
          <PhotosScreenImageContainer label={'left QP'} />
          <PhotosScreenImageContainer label={'left rear'} />
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={'front'}
            image={{
              uri: 'https://www.shutterstock.com/image-photo/front-view-close-crashed-car-600nw-729198382.jpg',
            }}
          />
          <Image
            style={styles.carImg}
            source={require('../../../assets/car-icon-image.png')}
          />
          <PhotosScreenImageContainer label={'rear'} />
        </View>
        <View style={styles.col3}>
          <PhotosScreenImageContainer label={'right front'} />
          <PhotosScreenImageContainer label={'right fender'} />
          <PhotosScreenImageContainer label={'right'} />
          <PhotosScreenImageContainer label={'right QP'} />
          <PhotosScreenImageContainer label={'right rear'} />
        </View>
      </View>
    </View>
  );
};

export default ExteriorSection;

const styles = StyleSheet.create({
  // exterior section styles
  exteriorContainer: {
    flex: 1,
    width: '100%',
    height: hp('75%'),
    padding: hp('2.25%'),
    marginBottom: hp('2.25%'),
    // padding: '5%',
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: COLORS.BG_DARK,
  },

  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2.25%'),
    // marginTop: '5%',
    flex: 1,
    // backgroundColor: 'dodgerblue',
  },
  col1: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
    // backgroundColor: 'teal',
  },
  col2: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
    // backgroundColor: 'tomato',
  },
  col3: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
    // backgroundColor: 'gold',
  },

  carImg: {
    width: '100%',
    height: hp('37.55%'),
    objectFit: 'contain',
  },

  sectionTitle: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
});
