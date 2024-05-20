import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useRef, useState} from 'react';
import FA6Icon from 'react-native-vector-icons/FontAwesome6';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
  MID_SPACING,
} from '../../../utils/ui-constants';
import PhotosScreenImageContainer from './PhotosScreenImageContainer';
import ImageUploadOptionsSheet from '../../ImageUploadOptionsSheet';

const PhotosSection = ({title}) => {
  const [images, setImages] = useState([
    {
      label: 'dashboard',
      url: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
    },
  ]);
  const [fileData, setFileData] = useState();
  const [fileUri, setFileUri] = useState();
  const refRBSheet = useRef();

  console.log('images === ', images);

  const handleAddImagesPress = mode => {
    let options = {
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };
    if (mode === 'camera') {
      launchCamera(options, response => {
        console.log('Response = ', response);

        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else if (response.customButton) {
          console.log('User tapped custom button: ', response.customButton);
          alert(response.customButton);
        } else {
          // console.log('response', JSON.stringify(response));
          // console.log('response DATA === ', response.assets[0].uri);
          const updatedImages = [...images];
          updatedImages.push({
            label: 'new label',
            url: response.assets[0].uri,
          });
          setImages(updatedImages);
        }
      });
    } else if (mode === 'gallery') {
      ImagePicker.openPicker({
        multiple: true,
        // includeBase64: true, //accessible through img.data
      })
        .then(uploadedImages => {
          const imagePaths = uploadedImages.map(img => ({
            label: 'new label',
            url: img.path,
          }));
          const updatedImages = [...images, ...imagePaths];
          // console.log('images === ', imagePaths);
          // console.log('images === ', images);
          // console.log('updated images === ', updatedImages);
          setImages(updatedImages);
          // console.log(images);
          // console.log('imagePaths === ', imagePaths);
        })
        .catch(err => console.log('no img upload err == ', err));
    } else {
      console.log('Incorrect image upload method');
    }

    // close bottom sheet after img upkoad
    refRBSheet.current.close();
  };

  return (
    <View
      style={[
        styles.photosSectionContainer,
        {marginBottom: title !== 'Damaged' ? hp('2.25%') : ''},
      ]}>
      {/* section header */}
      <View style={styles.photosSectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {/* images container */}
      <View style={styles.photosSectionImagesContainer}>
        {images?.length ? (
          <>
            {images?.map((img, index) => {
              console.log('item === ', img);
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
        ) : (
          <></>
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
        cameraOnPress={() => handleAddImagesPress('camera')}
        galleryOnPress={() => handleAddImagesPress('gallery')}
      />
      {/* <RBSheet
        ref={refRBSheet}
        // useNativeDriver={true}
        customStyles={{
          wrapper: {
            backgroundColor: 'transparent',
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
        }}
        customModalProps={{
          animationType: 'slide',
          statusBarTranslucent: true,
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View style={styles.imageUploadOptionsSheet}>
          <Text style={styles.imageUploadOptionsTitle}>Add image</Text>

          <TouchableOpacity
            style={styles.imageUploadOptionsContainer}
            onPress={() => handleAddImagesPress('camera')}>
            <FA6Icon name="camera" size={hp('2.75%')} color={COLORS.BLACK} />
            <Text style={styles.imageUploadOptionsText}>Take picture</Text>
          </TouchableOpacity>
          <View style={styles.imageUploadOptionsSeparator} />

          <TouchableOpacity
            style={styles.imageUploadOptionsContainer}
            onPress={() => handleAddImagesPress('gallery')}>
            <FA6Icon name="camera" size={hp('2.75%')} color={COLORS.BLACK} />
            <Text style={styles.imageUploadOptionsText}>
              Upload from gallery
            </Text>
          </TouchableOpacity>
        </View>
      </RBSheet> */}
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
    justifyContent: 'space-between',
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

  // imageUploadOptionsSheet: {
  //   padding: MID_SPACING,
  //   gap: hp('2.5%'),
  // },
  // imageUploadOptionsTitle: {
  //   color: COLORS.BLACK,
  //   // fontSize: hp('2.5%'),
  //   fontFamily: FONTS.BOLD,
  //   fontSize: FONT_SIZE.LARGE,
  //   marginBottom: hp('1.75%'),
  // },
  // imageUploadOptionsContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   gap: 10,
  // },
  // imageUploadOptionsSeparator: {
  //   width: '100%',
  //   height: 1,
  //   backgroundColor: '#cecece',
  // },
  // imageUploadOptionsText: {
  //   fontSize: hp('2.25%'),
  //   color: COLORS.BLACK,
  // },
});
