import {DELETE_EXTERIOR_IMG} from '@actionTypes';
import {usePhotos} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MID_BORDER_RADIUS} from '@constants';
import PropTypes from 'prop-types';
import React, {useState} from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function PhotosScreenImageContainer({
  label,
  image,
  width,
  height,
  onPressHandler,
  isSelected = false,
  exterior = false,
}) {
  const [isShowTooltip, setIsShowTooltip] = useState(false);
  const {dispatch, deleteImgHandler} = usePhotos();

  if (image?.url?.startsWith('/')) {
    image.url = 'https:/' + image.url;
  }

  function actionHandler() {
    setIsShowTooltip(prev => !prev);
  }

  function deleteHandler() {
    const payload = {
      id: image?.id,
      url: image.url,
      label: label,
    };
    dispatch({type: DELETE_EXTERIOR_IMG, payload, deleteImgHandler});
    setIsShowTooltip(false);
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
          <View style={[styles.innerContainer, !exterior && styles.justifyEnd]}>
            {exterior && (
              <View style={styles.topRow}>
                {isShowTooltip && (
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={deleteHandler}>
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={styles.moreButton}
                  onPress={actionHandler}>
                  <Icon
                    style={styles.moreIcon}
                    name="more-vert"
                    size={24}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>
            )}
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
        <Text style={styles.imgText}>{label}</Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
  },
  deleteButton: {
    backgroundColor: COLORS.WHITE,
    width: '60%',
    borderRadius: 3,
  },
  deleteButtonText: {
    color: COLORS.BLACK,
    padding: 4,
  },
  moreButton: {
    width: '40%',
    height: '100%',
  },
  moreIcon: {
    alignSelf: 'center',
  },
  justifyEnd: {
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
  exterior: PropTypes.bool,
};
