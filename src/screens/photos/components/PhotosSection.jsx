import {useJobData, usePhotos} from '@common/hooks';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  MID_BORDER_RADIUS,
  PHOTOS_INTERIOR,
} from '@constants';
import {getCategoryDetails, saveImage} from '@helpers';
import {
  API_ENDPOINTS,
  PhotoQueueService,
  QUERY_KEYS,
  useDeleteMutation,
  usePostMutation,
} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler, isIOS, showToastAtEnd} from '@utils';
import PropTypes from 'prop-types';
import {useCallback, useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {ImageUploadOptionsSheet} from './ImageUploadOptionsSheet';
import {OptionContainer} from './OptionContainer';
import {PhotosScreenImageContainer} from './PhotosScreenImageContainer';

export function PhotosSection({title, category}) {
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [failedQueuePhotos, setFailedQueuePhotos] = useState([]);
  const refRBSheet = useRef();
  const {dispatch, photos} = usePhotos();
  const {data: job} = useJobData();
  const queryClient = useQueryClient();
  const {isPending, mutate} = useDeleteMutation(
    handleSuccess,
    genericErrorHandler,
  );
  const {isPending: isUploadPending, mutate: postMutate} = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(job?.task_id),
    uploadImageSuccessHandler,
    handlePostPhotosError,
    {'Content-Type': 'multipart/form-data'},
  );

  const {deleteType, pictures, type} = getCategoryDetails(category, photos);
  const categoryLabel = category === PHOTOS_INTERIOR ? 'interior' : 'damaged';

  const fetchFailedImages = useCallback(async () => {
    try {
      const queuePhotos = await PhotoQueueService.getPhotosByCategory(
        job?.task_id,
        categoryLabel,
      );

      setFailedQueuePhotos(queuePhotos);
    } catch (error) {
      setFailedQueuePhotos([]);
    }
  }, [job, categoryLabel]);

  async function deleteHandler() {
    if (isPending || !job?.task_id) {
      return;
    }

    const pictureIndices = selectedIndices.filter(idx => idx < pictures.length);

    const deleteIds = pictureIndices
      .map(idx => pictures[idx]?.id)
      .filter(Boolean);

    //? Delete from queue only for failedQueuePhotos indices
    for (const idx of selectedIndices) {
      if (idx >= pictures.length) {
        const queuePhoto = failedQueuePhotos[idx - pictures.length];

        if (queuePhoto?.url) {
          await PhotoQueueService.clearQueueItem(job?.task_id, queuePhoto.url);
        }
      }
    }

    //? Perform API deletion if there are valid photo IDs
    if (deleteIds.length > 0) {
      mutate({
        deleteUrl: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(job?.task_id),
        payload: {photo_ids: deleteIds},
      });
    } else {
      // Dispatch only picture indices for state update
      dispatch({type: deleteType, payload: {indices: pictureIndices}});
      setIsSelectMode(false);
      setSelectedIndices([]);
    }

    await fetchFailedImages();
  }

  function handleSuccess() {
    dispatch({type: deleteType, payload: {indices: selectedIndices}});
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    setIsSelectMode(false);
    setSelectedIndices([]);
    showToastAtEnd({type: 'success', text2: MESSAGES.SUCCESS_DELETED_PICTURES});
  }

  function postDispatch(dispatchData) {
    dispatch(dispatchData);
    uploadImage(dispatchData.payload.url, dispatchData.payload.label);
  }

  async function rbSheetPressHandler(sourceType, label) {
    try {
      await saveImage(sourceType, label, postDispatch, type);
    } catch (err) {
      Toast.show({
        type: 'error',
        text2: err?.message || MESSAGES.ERROR_SELECT_IMAGE,
      });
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

  function uploadImage(photoUri, label) {
    const formData = new FormData();
    const uri = !isIOS() ? photoUri : photoUri.replace('file://', '');

    formData.append('photos', {
      uri,
      type: 'image/jpeg',
      name: `${label}.jpg`,
    });
    formData.append('labels', categoryLabel);
    formData.append('part_labels', label);

    const errorValue = {
      url: photoUri,
      category: categoryLabel,
      label,
    };

    postMutate({payload: formData, errorValue});
  }

  function uploadImageSuccessHandler() {
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
  }

  function addImageHandler() {
    if (isUploadPending) {
      return;
    }
    refRBSheet.current.open();
  }

  async function handlePostPhotosError(_data, variables) {
    const {errorValue} = variables;
    if (!errorValue?.url) {
      return;
    }

    Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
    dispatch({type: deleteType, payload: {indices: [pictures.length - 1]}}); //? remove from state

    try {
      await PhotoQueueService.savePhotoToUploadQueue(job?.task_id, errorValue);
      await fetchFailedImages();
    } catch (error) {
      Toast.show({type: 'error', text2: MESSAGES.ERROR_PHOTO_QUEUE});
    }
  }

  useEffect(() => {
    fetchFailedImages();
  }, [fetchFailedImages]);

  return (
    <View style={styles.photosSectionContainer}>
      {/* section header */}
      <View>
        <View style={styles.headingSection}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <OptionContainer
            isPending={isPending || isUploadPending}
            isItemsSelected={selectedIndices.length > 0}
            isSelectMode={isSelectMode}
            deleteHandler={deleteHandler}
            modeSelectHandler={selectModeHandler}
          />
        </View>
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
                  width={wp(27)}
                  height={wp(27)}
                />
              );
            })}
          </>
        )}
        {/* Failed Images */}
        {failedQueuePhotos?.length > 0 && (
          <>
            {failedQueuePhotos?.map((img, index) => (
              <PhotosScreenImageContainer
                onPressHandler={
                  isSelectMode
                    ? () => handleImagePress(index + pictures.length)
                    : null
                }
                isSelected={selectedIndices.includes(index + pictures.length)}
                label={img.label}
                image={img}
                key={`failed-${index}`}
                width={wp(27)}
                height={wp(27)}
                failed={true}
              />
            ))}
          </>
        )}
        <TouchableOpacity
          onPress={addImageHandler}
          style={styles.photosSectionAddImageBtn}>
          <MaterialIcon
            name="add-circle"
            size={hp('3.5')}
            color={COLORS.WHITE}
          />
        </TouchableOpacity>
        {renderSpace(pictures?.length + failedQueuePhotos.length)}
      </View>

      {/* image options modal */}
      <ImageUploadOptionsSheet
        refRBSheet={refRBSheet}
        cameraOnPress={rbSheetPressHandler}
        galleryOnPress={rbSheetPressHandler}
        category={category}
      />
    </View>
  );
}

function renderSpace(length) {
  let noOfSpaceBoxes = 0;
  if (length % 3 === 0) {
    noOfSpaceBoxes = 2;
  } else if (length % 3 === 1) {
    noOfSpaceBoxes = 1;
  }

  return (
    <>
      {[...Array(noOfSpaceBoxes)].map((_, index) => (
        <View key={index} style={styles.box} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  photosSectionContainer: {
    paddingTop: 20,
    flex: 1,
    minHeight: hp('20%'),
    paddingHorizontal: hp(1.3),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: COLORS.BG_DARK,
    gap: 20,
  },
  headingSection: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  photosSectionImagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    rowGap: hp(1.3),
  },
  photosSectionAddImageBtn: {
    width: wp(27),
    height: wp(27),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: MID_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: wp(27),
  },
});

PhotosSection.propTypes = {
  title: PropTypes.string,
  category: PropTypes.string,
};
