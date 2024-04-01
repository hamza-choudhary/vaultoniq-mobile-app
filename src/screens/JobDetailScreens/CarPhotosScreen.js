import React, {useRef, useState} from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';
import RBSheet from 'react-native-raw-bottom-sheet';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FA6Icon from 'react-native-vector-icons/FontAwesome6';

import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  MID_BORDER_RADIUS,
  MID_SPACING,
} from '../../utils/ui-constants';

const PhotosScreenImageContainer = ({label, image, width, height}) => {
  return (
    <TouchableOpacity
      style={[
        styles.imgContainer,
        {width: width || '100%', height: height || hp('11.5%')},
      ]}>
      {image ? (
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
            source={require('../../assets/car-icon-image.png')}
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
        {/* <PhotosScreenImageContainer
          label={'dashboard'}
          image={{
            uri: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
          }}
          width={wp('25%')}
          height={wp('25%')}
        />
        <PhotosScreenImageContainer
          label={'dashboard'}
          image={{
            uri: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
          }}
          width={wp('25%')}
          height={wp('25%')}
        /> */}
        {/* <PhotosScreenImageContainer
          label={'dashboard'}
          image={{
            uri: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
          }}
          width={wp('25%')}
          height={wp('25%')}
        /> */}

        <TouchableOpacity
          onPress={() => refRBSheet.current.open()}
          style={styles.photosSectionAddImageBtn}>
          <Icon name="add-circle" size={hp('3.5')} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>

      {/* image options modal */}
      <RBSheet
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
      </RBSheet>
    </View>
  );
};

const data = [
  {type: 'ExteriorSection', key: '1'},
  {type: 'InteriorSection', key: '2'},
  {type: 'DamagedSection', key: '3'},
];
const renderItem = ({item}) => {
  // Check the type of component to render based on the item's type
  switch (item.type) {
    case 'ExteriorSection':
      return <ExteriorSection />;
    case 'InteriorSection':
      return <PhotosSection title={'Interior'} />;
    case 'DamagedSection':
      return <PhotosSection title={'Damaged'} />;
    default:
      return null;
  }
};

const CarPhotosScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.key}
      />
    </SafeAreaView>
  );
};

export default CarPhotosScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    // justifyContent: 'center',
    backgroundColor: COLORS.BG_BASE,
    padding: hp('2.25%'),
    // padding: '5%',
    gap: 20,
    // backgroundColor: 'violet',
  },
  sectionTitle: {
    fontSize: 24,
    color: COLORS.WHITE,
    fontWeight: 'bold',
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

  // photos section styles
  photosSectionContainer: {
    flex: 1,
    // width: '100%',
    minHeight: hp('20%'),
    padding: hp('2.25%'),
    // padding: '5%',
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
  imageUploadOptionsSheet: {
    padding: MID_SPACING,
    gap: hp('2.5%'),
  },
  imageUploadOptionsTitle: {
    color: COLORS.BLACK,
    fontSize: hp('2.5%'),
    marginBottom: hp('1.75%'),
  },
  imageUploadOptionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  imageUploadOptionsSeparator: {
    width: '100%',
    height: 1,
    backgroundColor: '#cecece',
  },
  imageUploadOptionsText: {
    fontSize: hp('2.25%'),
    color: COLORS.BLACK,
  },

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
    marginBottom: hp('0.75%'),
  },
  imgBackgroundText: {
    color: COLORS.WHITE,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // padding: '7%',
    padding: hp('0.75%'),
    width: '100%',
    textAlign: 'center',
  },
});
