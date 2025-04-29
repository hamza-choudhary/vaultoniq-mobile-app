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
import React, {useEffect, useRef, useState} from 'react';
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
  const refRBSheet = useRef();
  const {data: job} = useJobData();
  const {dispatch, photos} = usePhotos();
  const {isPending, mutate} = useDeleteMutation(
    handleSuccess,
    genericErrorHandler,
  );
  const {isPending: isUploadPending, mutate: postMutate} = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(job?.task_id) + 'he',
    uploadImageSuccessHandler,
    handlePostPhotosError, //FIXME: Save images in Queue
    {'Content-Type': 'multipart/form-data'},
  );

  async function handlePostPhotosError(_data, variables) {
    const {errorValue} = variables;
    if (!errorValue?.url) {
      return;
    }

    try {
      await PhotoQueueService.savePhotoToUploadQueue(job?.task_id, errorValue);
    } catch (error) {
      console.log(error); //FIXME: remove this
      Toast.show({type: 'error', text2: MESSAGES.ERROR_PHOTO_QUEUE});
    }
  }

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

  function selectModeHandler() {
    setIsSelectMode(prev => !prev);
    setSelectedLabels([]);
  }
  function deleteHandler() {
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
      return;
    }

    dispatch({type: DELETE_EXTERIOR_IMG, payload: {labels: selectedLabels}});
    setIsSelectMode(false);
    setSelectedLabels([]);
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
      photoId: photoId,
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
    }

    mutate({
      deleteUrl: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(job?.task_id),
      payload: {photo_ids: [photoId]},
      successValues: true,
    });

    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
  }

  useEffect(() => {
    (async () => {
      const queue = await PhotoQueueService.getQueue();
      console.log('queue', JSON.stringify(queue, null, 2));
    })();
  });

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
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFront}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftFront)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftFront)}
            image={pictures?.leftFront}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFender}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftFender)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftFender)}
            image={pictures?.leftFender}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.left}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.left)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.left)}
            image={pictures?.left}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftQP}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftQP)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftQP)}
            image={pictures?.leftQP}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftRear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftRear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftRear)}
            image={pictures?.leftRear}
          />
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.front}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.front)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.front)}
            image={pictures?.front}
          />
          <Image
            style={styles.carImg}
            source={require('@assets/images/car-icon-image.png')}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rear)}
            image={pictures?.rear}
          />
        </View>
        <View style={styles.col3}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFront}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightFront)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightFront)}
            image={pictures?.rightFront}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFender}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightFender)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightFender)}
            image={pictures?.rightFender}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.right}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.right)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.right)}
            image={pictures?.right}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightQP}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightQP)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightQP)}
            image={pictures?.rightQP}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightRear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightRear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightRear)}
            image={pictures?.rightRear}
          />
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
