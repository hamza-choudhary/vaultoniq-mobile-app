import PropTypes from 'prop-types';
import {useContext, useRef, useState} from 'react';

import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import {launchCamera} from 'react-native-image-picker';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import IonIcons from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

import ErrorMessage from '../../../common/components/errorMessage';
import {PHOTOS_INTERIOR} from '../../../constants/general';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MID_BORDER_RADIUS,
} from '../../../constants/ui';
import {PhotosContext} from '../../../contexts';
import {
  ADD_DAMAGED_IMG,
  ADD_INTERIOR_IMG,
  DELETE_DAMAGED_IMG,
  DELETE_INTERIOR_IMG,
} from '../../../contexts/PhotosScreenContext/actionTypesPhotos';
import ImageUploadOptionsSheet from '../../ImageUploadOptionsSheet';
import PhotosScreenImageContainer from './PhotosScreenImageContainer';

export default function PhotosSection({title, category}) {
  const [error, setError] = useState(null);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [isSelectMode, setIsSelectMode] = useState(false);

  const refRBSheet = useRef();

  const {dispatch, photos} = useContext(PhotosContext);

  const pictures =
    category === PHOTOS_INTERIOR ? photos.interior : photos.damaged;

  const type =
    category === PHOTOS_INTERIOR ? ADD_INTERIOR_IMG : ADD_DAMAGED_IMG;

  const deleteType =
    category === PHOTOS_INTERIOR ? DELETE_INTERIOR_IMG : DELETE_DAMAGED_IMG;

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

      dispatch({type: type, payload: newImage});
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

      const newImage = {
        label: label,
        url: galleryImg.path,
      };
      dispatch({type: type, payload: newImage});
    } catch (err) {
      setError('Failed to pick images from gallery');
    } finally {
      refRBSheet.current.close();
    }
  }

  function handleImagePress(index) {
    setSelectedIndices(prevIndices =>
      prevIndices.includes(index)
        ? prevIndices.filter(i => i !== index)
        : [...prevIndices, index],
    );
  }

  function selectModeHandler() {
    setIsSelectMode(prev => !prev);
    setSelectedIndices([]);
  }

  function deleteHandler() {
    dispatch({type: deleteType, payload: {indices: selectedIndices}});
    setIsSelectMode(false);
    setSelectedIndices([]);
    //TODO: add logic to send api request to delete
  }

  return (
    <View style={styles.photosSectionContainer}>
      {/* section header */}
      <View>
        <View style={styles.headingSection}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <View style={styles.iconContainer}>
            {selectedIndices.length > 0 && (
              <TouchableOpacity onPress={deleteHandler}>
                <IonIcons name="trash-outline" size={24} color={COLORS.WHITE} />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={selectModeHandler}>
              <MCIcon
                name="checkbox-multiple-blank-outline"
                size={24}
                color={isSelectMode ? COLORS.BLUE : COLORS.WHITE}
              />
            </TouchableOpacity>
          </View>
        </View>
        <ErrorMessage message={error} />
      </View>
      {/* images container */}
      <View style={styles.photosSectionImagesContainer}>
        {pictures?.length > 0 && (
          <>
            {pictures?.map((img, index) => {
              return (
                <PhotosScreenImageContainer
                  onPressHandler={
                    isSelectMode ? () => handleImagePress(index) : null
                  }
                  isSelected={selectedIndices.includes(index)}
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
          <MaterialIcon
            name="add-circle"
            size={hp('3.5')}
            color={COLORS.WHITE}
          />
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
}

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
  headingSection: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  photosSectionImagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    gap: 10,
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    justifyContent: 'flex-end',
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

PhotosSection.propTypes = {
  title: PropTypes.string,
  category: PropTypes.string,
};
