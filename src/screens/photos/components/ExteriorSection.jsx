import {ADD_EXTERIOR_IMG, DELETE_EXTERIOR_IMG} from '@actionTypes';
import {ImageUploadSheet} from '@common/components';
import {useJobData, usePhotos} from '@common/hooks';
import {
  CAMERA,
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  GALLERY,
  MESSAGES,
  PHOTOS_EXTERIOR,
} from '@constants';
import {saveImage} from '@helpers';
import {
  API_ENDPOINTS,
  PhotoQueueService,
  QUERY_KEYS,
  useDeleteMutation,
  usePostMutation,
} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler, isIOS, showToastAtEnd} from '@utils';
import {useCallback, useEffect, useRef, useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import {ExportPhotos} from './ExportPhotos';
import {OptionContainer} from './OptionContainer';
import {PhotosScreenImageContainer} from './PhotosScreenImageContainer';

export function ExteriorSection() {
  const [selectedLabels, setSelectedLabels] = useState([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [currentLabel, setCurrentLabel] = useState(null);
  const [failedQueuePhotos, setFailedQueuePhotos] = useState([]);
  const refRBSheet = useRef();
  const {data: job} = useJobData();
  const {dispatch, photos} = usePhotos();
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

  const queryClient = useQueryClient();

  const pictures = photos?.exterior;

  function onPressHandler(label) {
    if (isUploadPending) {
      return;
    }

    setCurrentLabel(label);
    if (!isSelectMode) {
      refRBSheet.current.open();
      return;
    }

    setSelectedLabels(prevLabels => {
      if (prevLabels.includes(label) && pictures[label]) {
        return prevLabels.filter(item => item !== label);
      } else if (!prevLabels.includes(label) && pictures[label]) {
        return [...prevLabels, label];
      }

      return prevLabels;
    });
  }

  const fetchFailedImages = useCallback(async () => {
    try {
      const queuePhotos = await PhotoQueueService.getPhotosByCategory(
        job?.task_id,
        'exterior',
      );

      setFailedQueuePhotos(queuePhotos);
    } catch (error) {
      setFailedQueuePhotos([]);
    }
  }, [job]);

  function selectModeHandler() {
    setIsSelectMode(prev => !prev);
    setSelectedLabels([]);
  }

  async function deleteHandler() {
    if (isPending || !job?.task_id) {
      return;
    }
    const deleteIds = selectedLabels
      .map(lbl => pictures[lbl]?.id)
      .filter(Boolean);

    if (deleteIds.length > 0) {
      mutate({
        deleteUrl: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(job?.task_id),
        payload: {photo_ids: deleteIds},
      });
    }

    // Delete from queue for each selected label
    for (const label of selectedLabels) {
      await PhotoQueueService.deleteByLabelCategory(
        job.task_id,
        'exterior',
        label,
      );
    }

    dispatch({type: DELETE_EXTERIOR_IMG, payload: {labels: selectedLabels}});
    setIsSelectMode(false);
    setSelectedLabels([]);
    fetchFailedImages();
  }

  function handleSuccess(_data, variables) {
    const {successValues} = variables || {};
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));

    //? mutation called when uploading photo
    if (successValues) {
      return;
    }
    dispatch({type: DELETE_EXTERIOR_IMG, payload: {labels: selectedLabels}});
    setIsSelectMode(false);
    setSelectedLabels([]);
    showToastAtEnd({type: 'success', text2: MESSAGES.SUCCESS_DELETED_PICTURES}); //Disabled this
  }

  function postDispatch(dispatchData) {
    dispatch(dispatchData);
    uploadImage(dispatchData.payload.url);
  }

  async function rbSheetPressHandler(sourceType) {
    try {
      await saveImage(sourceType, currentLabel, postDispatch, ADD_EXTERIOR_IMG);
      await PhotoQueueService.deleteByLabelCategory(
        job?.task_id,
        'exterior',
        currentLabel,
      );
    } catch (err) {
      Toast.show({
        type: 'error',
        text2: err?.message || MESSAGES.ERROR_SELECT_IMAGE,
      });
    } finally {
      refRBSheet.current.close();
    }
  }

  function uploadImage(photoUri) {
    const formData = new FormData();
    const photoId = photos?.exterior?.[currentLabel]?.id;
    const uri = !isIOS() ? photoUri : photoUri.replace('file://', '');

    formData.append('photos', {
      uri,
      type: 'image/jpeg',
      name: `${currentLabel}.jpg`,
    });
    formData.append('labels', 'exterior');
    formData.append('part_labels', currentLabel);

    const errorValue = {
      url: photoUri,
      id: photoId,
      category: 'exterior',
      label: currentLabel,
    };

    postMutate({payload: formData, successValues: photoId, errorValue});
  }

  function uploadImageSuccessHandler(_data, variables) {
    const {successValues: photoId} = variables;

    if (!photoId) {
      queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
      Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
      return;
    }

    mutate({
      deleteUrl: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(job?.task_id),
      payload: {photo_ids: [photoId]},
      successValues: true,
    });

    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
  }

  async function handlePostPhotosError(_data, variables) {
    const {errorValue} = variables;
    if (!errorValue?.url) {
      return;
    }

    Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});

    try {
      await PhotoQueueService.savePhotoToUploadQueue(job?.task_id, errorValue);
      await fetchFailedImages();
    } catch (error) {
      Toast.show({type: 'error', text2: MESSAGES.ERROR_PHOTO_QUEUE});
    }
  }

  function getImageProps(label) {
    const queuePhoto = failedQueuePhotos.find(photo => photo.label === label);

    if (queuePhoto) {
      return {url: {url: queuePhoto.url}, failed: true};
    }
    return {url: pictures?.[label], failed: false};
  }

  useEffect(() => {
    fetchFailedImages();
  }, [fetchFailedImages]);

  return (
    <View style={styles.exteriorContainer}>
      <View>
        <View style={styles.headingSection}>
          <Text style={styles.sectionTitle}>Exterior</Text>
          <View style={styles.options}>
            <ExportPhotos />
            <OptionContainer
              isPending={isPending || isUploadPending}
              isItemsSelected={selectedLabels.length > 0}
              isSelectMode={isSelectMode}
              deleteHandler={deleteHandler}
              modeSelectHandler={selectModeHandler}
            />
          </View>
        </View>
      </View>
      <View style={styles.imagesContainer}>
        <View style={styles.col1}>
          {[
            PHOTOS_EXTERIOR.leftFront,
            PHOTOS_EXTERIOR.leftFender,
            PHOTOS_EXTERIOR.left,
            PHOTOS_EXTERIOR.leftQP,
            PHOTOS_EXTERIOR.leftRear,
          ].map(label => {
            const {url, failed} = getImageProps(label);
            return (
              <PhotosScreenImageContainer
                key={label}
                label={label}
                isSelected={selectedLabels.includes(label)}
                onPressHandler={() => onPressHandler(label)}
                image={url}
                failed={failed}
              />
            );
          })}
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.front}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.front)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.front)}
            image={getImageProps(PHOTOS_EXTERIOR.front).url}
            failed={getImageProps(PHOTOS_EXTERIOR.front).failed}
          />
          <Image
            style={styles.carImg}
            source={require('@assets/images/car-icon-image.png')}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rear)}
            image={getImageProps(PHOTOS_EXTERIOR.rear).url}
            failed={getImageProps(PHOTOS_EXTERIOR.rear).failed}
          />
        </View>
        <View style={styles.col3}>
          {[
            PHOTOS_EXTERIOR.rightFront,
            PHOTOS_EXTERIOR.rightFender,
            PHOTOS_EXTERIOR.right,
            PHOTOS_EXTERIOR.rightQP,
            PHOTOS_EXTERIOR.rightRear,
          ].map(label => {
            const {url, failed} = getImageProps(label);
            return (
              <PhotosScreenImageContainer
                key={label}
                label={label}
                isSelected={selectedLabels.includes(label)}
                onPressHandler={() => onPressHandler(label)}
                image={url}
                failed={failed}
              />
            );
          })}
        </View>
      </View>
      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() => rbSheetPressHandler(CAMERA)}
        galleryOnPress={() => rbSheetPressHandler(GALLERY)}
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
  headingSection: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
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
  options: {flexDirection: 'row', gap: 16, alignItems: 'center'},
});
