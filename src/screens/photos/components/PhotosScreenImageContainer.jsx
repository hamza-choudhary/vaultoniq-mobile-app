import {COLORS, FONT_SIZE, FONTS, MID_BORDER_RADIUS} from '@constants';
import {convertValueToLabel} from '@helpers/convertValueToLabel';
import PropTypes from 'prop-types';
import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export function PhotosScreenImageContainer({
  label,
  image,
  width,
  height,
  onPressHandler,
  isSelected = false,
}) {
  if (image?.url?.startsWith('/')) {
    image.url = 'https:/' + image.url;
  }

  return (
    <TouchableOpacity
      onPress={onPressHandler}
      style={[
        styles.imgContainer,
        {width: width || '100%', height: height || hp('11.5%')},
        isSelected && styles.selectedImgContainer,
      ]}>
      {image?.url ? (
        <ImageBackground
          source={{uri: image?.url}}
          resizeMode="cover"
          style={styles.imgBackground}>
          <View style={styles.innerContainer}>
            <Text
              style={[
                styles.imgBackgroundText,
                isSelected && styles.selectedImgBackgroundText,
              ]}>
              {label}
            </Text>
          </View>
        </ImageBackground>
      ) : (
        <Text style={styles.imgText}>{convertValueToLabel(label)}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  imgContainer: {
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: MID_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  selectedImgContainer: {
    borderColor: COLORS.BLUE,
  },
  imgBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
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
    padding: hp('0.75%'),
    width: '100%',
    textAlign: 'center',
  },
  selectedImgBackgroundText: {
    backgroundColor: 'rgba(41, 133, 209, 0.5)',
  },
  innerContainer: {
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'flex-end',
  },
});

PhotosScreenImageContainer.propTypes = {
  label: PropTypes.string,
  image: PropTypes.object,
  width: PropTypes.any,
  height: PropTypes.any,
  onPressHandler: PropTypes.func,
  isSelected: PropTypes.bool,
};
