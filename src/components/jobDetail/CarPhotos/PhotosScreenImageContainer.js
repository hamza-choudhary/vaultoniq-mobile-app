import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
} from '../../../utils/ui-constants';

const PhotosScreenImageContainer = ({
  label,
  image,
  width,
  height,
  onPressHandler,
}) => {
  return (
    <TouchableOpacity
      onPress={onPressHandler ? () => onPressHandler(label) : null}
      style={[
        styles.imgContainer,
        {width: width || '100%', height: height || hp('11.5%')},
      ]}>
      {image?.uri ? (
        <ImageBackground
          source={image}
          resizeMode="cover"
          style={styles.imgBackground}>
          <Text style={styles.imgBackgroundText}>{label}</Text>
        </ImageBackground>
      ) : (
        <Text style={styles.imgText}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

export default PhotosScreenImageContainer;

const styles = StyleSheet.create({
  // img container styles
  imgContainer: {
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: MID_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },

  imgBackground: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  imgText: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    marginBottom: hp('0.75%'),
  },
  imgBackgroundText: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // padding: '7%',
    padding: hp('0.75%'),
    width: '100%',
    textAlign: 'center',
  },
});
