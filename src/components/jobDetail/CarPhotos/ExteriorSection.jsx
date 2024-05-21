import React, {useContext, useRef, useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import {launchCamera} from 'react-native-image-picker';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {PHOTOS_EXTERIOR} from '../../../constants/constants';
import {PhotosContext} from '../../../contexts';
import {ADD_EXTERIOR_IMG} from '../../../contexts/PhotosScreenContext/actionTypesPhotos';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../../utils/ui-constants';
import ExteriorImgUploadSheet from './ExteriorImgUploadSheet';
import PhotosScreenImageContainer from './PhotosScreenImageContainer';

export default function ExteriorSection() {
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [error, setError] = useState(null);
  const refRBSheet = useRef();

  const {dispatch, photos} = useContext(PhotosContext);

  function onPressHandler(label) {
    console.log(label);
    setSelectedLabel(label);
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
        label: selectedLabel,
        url: response.assets[0].uri,
      };

      dispatch({type: ADD_EXTERIOR_IMG, payload});
    } catch (err) {
      setError('Failed to launch camera');
    } finally {
      refRBSheet.current.close();
    }
  }

  console.log(photos.exterior);

  async function galleryPressHandler() {
    try {
      const galleryImg = await ImageCropPicker.openPicker({
        multiple: false,
      });

      const payload = {
        label: selectedLabel,
        url: galleryImg.path,
      };

      dispatch({type: ADD_EXTERIOR_IMG, payload});
    } catch (err) {
      setError('Failed to pick images from gallery');
    } finally {
      refRBSheet.current.close();
    }
  }

  return (
    <View style={styles.exteriorContainer}>
      <Text style={styles.sectionTitle}>Exterior</Text>
      <View style={styles.imagesContainer}>
        <View style={styles.col1}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFront}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftFront)}
            image={{uri: photos?.exterior?.leftFront}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFender}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftFender)}
            image={{uri: photos?.exterior?.leftFender}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.left}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.left)}
            image={{uri: photos?.exterior?.left}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftQP}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftQP)}
            image={{uri: photos?.exterior?.leftQP}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftRear}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftRear)}
            image={{uri: photos?.exterior?.leftRear}}
          />
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.front}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.front)}
            image={{uri: photos?.exterior?.front}}
          />
          <Image
            style={styles.carImg}
            source={require('../../../assets/car-icon-image.png')}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rear}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rear)}
            image={{uri: photos?.exterior?.rear}}
          />
        </View>
        <View style={styles.col3}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFront}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightFront)}
            image={{uri: photos?.exterior?.rightFront}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFender}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightFender)}
            image={{uri: photos?.exterior?.rightFender}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.right}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.right)}
            image={{uri: photos?.exterior?.right}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightQP}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightQP)}
            image={{uri: photos?.exterior?.rightQP}}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightRear}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightRear)}
            image={{uri: photos?.exterior?.rightRear}}
          />
        </View>
      </View>
      <ExteriorImgUploadSheet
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
