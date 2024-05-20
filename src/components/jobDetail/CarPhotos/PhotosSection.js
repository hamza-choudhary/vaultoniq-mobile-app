import React, {useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import FA6Icon from 'react-native-vector-icons/FontAwesome6';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
  MID_SPACING,
} from '../../../utils/ui-constants';
import ImageUploadOptionsSheet from '../../ImageUploadOptionsSheet';
import PhotosScreenImageContainer from './PhotosScreenImageContainer';

const PhotosSection = ({title, category}) => {
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);
  const refRBSheet = useRef();

  async function cameraPressHandler(label) {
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
      const newImage = {
        label: label,
        url: response.assets[0].uri,
      };
      setImages(prevImages => [...prevImages, newImage]);
    } catch (err) {
      setError('Failed to launch camera');
    } finally {
      refRBSheet.current.close();
    }
  }

  async function galleryPressHandler(label) {
    try {
      const galleryImg = await ImagePicker.openPicker({
        multiple: false,
      });

      const imgPath = {
        label: label,
        url: galleryImg.path,
      };
      setImages(prevImages => [...prevImages, imgPath]);
    } catch (err) {
      setError('Failed to pick images from gallery');
    } finally {
      refRBSheet.current.close();
    }
  }

  return (
    <View style={styles.photosSectionContainer}>
      {/* section header */}
      <View style={styles.photosSectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {/* images container */}
      <View style={styles.photosSectionImagesContainer}>
        {images?.length > 0 && (
          <>
            {images?.map((img, index) => {
              return (
                <PhotosScreenImageContainer
                  label={img.label}
                  image={{
                    uri: img.url,
                  }}
                  key={index}
                  width={wp('25%')}
                  height={wp('25%')}
                />
              );
            })}
          </>
        )}

        <TouchableOpacity
          onPress={() => refRBSheet.current.open()}
          style={styles.photosSectionAddImageBtn}>
          <Icon name="add-circle" size={hp('3.5')} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>

      {/* image options modal */}
      <ImageUploadOptionsSheet
        refRBSheet={refRBSheet}
        cameraOnPress={cameraPressHandler}
        galleryOnPress={galleryPressHandler}
        category={category}
      />
    </View>
  );
};

export default PhotosSection;

const styles = StyleSheet.create({
  // photos section styles
  sectionTitle: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  photosSectionContainer: {
    flex: 1,
    minHeight: hp('20%'),
    padding: hp('2.25%'),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: COLORS.BG_DARK,
    gap: 10,
  },
  photosSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  photosSectionImagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    gap: 10,
  },
  photosSectionAddImageBtn: {
    width: wp('25%'),
    height: wp('25%'),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: MID_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
