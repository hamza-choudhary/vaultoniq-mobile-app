import {ADD_EXTERIOR_IMG} from '@actionTypes';
import {ImageUploadSheet} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  PHOTOS_EXTERIOR,
} from '@constants';
import {PhotosContext} from '@contexts';
import React, {useContext, useRef, useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import {launchCamera} from 'react-native-image-picker';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {PhotosScreenImageContainer} from './PhotosScreenImageContainer';

export function ExteriorSection() {
  const [selectedImg, setSelectedImg] = useState({label: null, id: null});
  const [error, setError] = useState(null);
  const refRBSheet = useRef();

  const {dispatch, photos, deleteImgHandler} = useContext(PhotosContext);

  function onPressHandler(imgObj) {
    // console.log(imgObj, 'img obj');
    setSelectedImg(imgObj);
    refRBSheet.current.open();
  }

  async function cameraPressHandler() {
    try {
      const response = await launchCamera({
        storageOptions: {
          skipBackup: true,
          path: 'images',
        },
      });
      if (response.errorCode) {
        throw new Error(`ImagePicker Error: ${response.errorMessage}`);
      }
      const payload = {
        label: selectedImg.label,
        id: selectedImg?.id,
        url: response.assets[0].uri,
      };

      // console.log(payload)

      dispatch({type: ADD_EXTERIOR_IMG, payload, deleteImgHandler});
    } catch (err) {
      setError('Failed to launch camera');
    } finally {
      refRBSheet.current.close();
    }
  }

  async function galleryPressHandler() {
    try {
      const galleryImg = await ImageCropPicker.openPicker({
        multiple: false,
      });

      const payload = {
        label: selectedImg.label,
        id: selectedImg?.id,
        url: galleryImg.path,
      };

      dispatch({type: ADD_EXTERIOR_IMG, payload, deleteImgHandler});
    } catch (err) {
      setError('Failed to pick images from gallery');
    } finally {
      refRBSheet.current.close();
    }
  }

  console.log(JSON.stringify(photos.exterior, null, 2));

  return (
    <View style={styles.exteriorContainer}>
      <Text style={styles.sectionTitle}>Exterior</Text>
      <View style={styles.imagesContainer}>
        <View style={styles.col1}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFront}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.leftFront,
                id: photos?.exterior?.leftFront?.id,
              })
            }
            image={{uri: photos?.exterior?.leftFront?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFender}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.leftFender,
                id: photos?.exterior?.leftFender?.id,
              })
            }
            image={{uri: photos?.exterior?.leftFender?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.left}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.left,
                id: photos?.exterior?.left?.id,
              })
            }
            image={{uri: photos?.exterior?.left?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftQP}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.leftQP,
                id: photos?.exterior?.leftQP?.id,
              })
            }
            image={{uri: photos?.exterior?.leftQP?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftRear}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.leftRear,
                id: photos?.exterior?.leftRear?.id,
              })
            }
            image={{uri: photos?.exterior?.leftRear?.url}}
          />
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.front}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.front,
                id: photos?.exterior?.front?.id,
              })
            }
            image={{uri: photos?.exterior?.front?.url}}
          />
          <Image
            style={styles.carImg}
            source={require('@assets/images/car-icon-image.png')}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rear}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.rear,
                id: photos?.exterior?.rear?.id,
              })
            }
            image={{uri: photos?.exterior?.rear?.url}}
          />
        </View>
        <View style={styles.col3}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFront}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.rightFront,
                id: photos?.exterior?.rightFront?.id,
              })
            }
            image={{uri: photos?.exterior?.rightFront?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFender}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.rightFender,
                id: photos?.exterior?.rightFender?.id,
              })
            }
            image={{uri: photos?.exterior?.rightFender?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.right}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.right,
                id: photos?.exterior?.right?.id,
              })
            }
            image={{uri: photos?.exterior?.right?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightQP}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.rightQP,
                id: photos?.exterior?.rightQP?.id,
              })
            }
            image={{uri: photos?.exterior?.rightQP?.url}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightRear}
            onPressHandler={() =>
              onPressHandler({
                label: PHOTOS_EXTERIOR.rightRear,
                id: photos?.exterior?.rightRear?.id,
              })
            }
            image={{uri: photos?.exterior?.rightRear?.url}}
          />
        </View>
      </View>
      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={cameraPressHandler}
        galleryOnPress={galleryPressHandler}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  exteriorContainer: {
    flex: 1,
    width: '100%',
    height: hp('75%'),
    padding: hp('2.25%'),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: COLORS.BG_DARK,
  },

  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2.25%'),
    flex: 1,
  },
  col1: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
  },
  col2: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
  },
  col3: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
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
