import {ErrorMessage} from '@common/components';
import {useJobData, usePhotos} from '@common/hooks';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  MID_BORDER_RADIUS,
} from '@constants';
import {getCategoryDetails} from '@helpers';
import {API_ENDPOINTS, QUERY_KEYS, useDeleteMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import PropTypes from 'prop-types';
import {useRef, useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import {launchCamera} from 'react-native-image-picker';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import IonIcons from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {ImageUploadOptionsSheet} from './ImageUploadOptionsSheet';
import {PhotosScreenImageContainer} from './PhotosScreenImageContainer';

export function PhotosSection({title, category}) {
  const [error, setError] = useState(null);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const refRBSheet = useRef();
  const {dispatch, photos} = usePhotos();
  const {data: job} = useJobData();
  const queryClient = useQueryClient();
  //FIXME: jump back to mutate once new end point is created for bulk deletion
  const {isPending, mutateAsync} = useDeleteMutation();

  const {deleteType, pictures, type} = getCategoryDetails(category, photos);

  async function deleteHandler() {
    const deletePromises = selectedIndices.map(idx => {
      const imgId = pictures[idx]?.id;
      if (imgId) {
        return mutateAsync({
          deleteUrl: API_ENDPOINTS.DELETE_PHOTO({taskId: job.task_id, imgId}),
        });
      }
    });

    setError(null);
    try {
      await Promise.all(deletePromises);
      onDeleteSuccess();
    } catch (err) {
      setError(MESSAGES.ERRORS.API);
    }
  }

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

  function onDeleteSuccess() {
    dispatch({
      type: deleteType,
      payload: {indices: selectedIndices},
    });
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    setIsSelectMode(false);
    setSelectedIndices([]);
    //FIXME:Handle toastify here
  }

  return (
    <View style={styles.photosSectionContainer}>
      {/* section header */}
      <View>
        <View style={styles.headingSection}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <View style={styles.iconContainer}>
            {isPending && (
              <ActivityIndicator size="small" color={COLORS.WHITE} />
            )}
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
                  image={img}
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
