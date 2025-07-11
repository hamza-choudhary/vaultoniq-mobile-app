import {ImageUploadSheet} from '@common/components';
import {
  CAMERA,
  COLORS,
  DEFAULT_BORDER_RADIUS,
  GALLERY,
  MESSAGES,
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
import {genericErrorHandler, isIOS} from '@utils';
import {useJobData} from 'common/hooks';
import PropTypes from 'prop-types';
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  TouchableOpacity,
  View,
  ImageBackground,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function ImagePicker({url, changeHandler, label, photoId}) {
  const [failedPhoto, setFailedPhoto] = useState(null);
  const {data: job} = useJobData();
  const queryClient = useQueryClient();
  const refRBSheet = useRef();
  const {isPending: postIsPending, mutate: postMutate} = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(job?.task_id),
    uploadImageSuccessHandler,
    handlePostPhotosError,
    {'Content-Type': 'multipart/form-data'},
  );
  const {isPending: deleteIsPending, mutate: deleteMutate} = useDeleteMutation(
    deleteImageSuccessHandler,
    genericErrorHandler,
  );

  const isLoading = postIsPending || deleteIsPending;

  function pressHandler() {
    if (isLoading) {
      return;
    }

    if (!url || url?.startsWith('file')) {
      refRBSheet.current.open();
      return;
    }

    Alert.alert(MESSAGES.ARE_YOU_SURE, MESSAGES.DELETE_PREVIOUS_PICTURE, [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => {
          refRBSheet.current.open();
        },
      },
    ]);
  }

  const fetchFailedImages = useCallback(async () => {
    const photos = await PhotoQueueService.getPhotosByLabelCategory(
      job?.task_id,
      label,
      label,
    );

    setFailedPhoto(photos.length ? photos[0] : []);
  }, [job, label]);

  function postDispatch(dispatchData) {
    changeHandler(dispatchData.payload.url);
    uploadImage(dispatchData.payload.url);
  }

  async function selectImageHandler(sourceType) {
    try {
      await saveImage(sourceType, null, postDispatch, null);
      // delete previous queue photos
      await PhotoQueueService.deleteByCategory(job?.task_id, label);
    } catch (err) {
      Toast.show({
        type: 'error',
        text2: err?.message || MESSAGES.ERROR_SELECT_IMAGE,
      });
    } finally {
      refRBSheet.current.close();
    }
  }

  function uploadImage(photoUrl) {
    const formData = new FormData();
    const uri = !isIOS() ? photoUrl : photoUrl.replace('file://', '');

    formData.append('photos', {
      uri,
      type: 'image/jpeg',
      name: `${label}.jpg`,
    });
    formData.append('labels', label);
    formData.append('part_labels', label);

    const errorValue = {
      url: photoUrl,
      id: photoId,
      category: label,
      label: label,
    };

    postMutate({payload: formData, errorValue});
  }

  function uploadImageSuccessHandler() {
    if (photoId) {
      deleteMutate({
        deleteUrl: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(job?.task_id),
        payload: {photo_ids: [photoId]},
        successValues: true,
      });
    }

    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
  }

  async function deleteImageSuccessHandler() {
    //? delete from queue if there is item
    await PhotoQueueService.deleteByCategory(job?.task_id, label);
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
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

  useEffect(() => {
    fetchFailedImages();
  }, [fetchFailedImages]);

  const imageUri = failedPhoto?.url || url;
  const isValidUri =
    imageUri && typeof imageUri === 'string' && imageUri.length > 0;

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={pressHandler}>
        {isValidUri ? (
          <View style={styles.imageWrapper}>
            <ImageBackground
              style={styles.img}
              source={{uri: imageUri}}
              resizeMode="cover"
              imageStyle={styles.imageStyle}>
              {isLoading && (
                <View style={[styles.overlay, styles.loading]}>
                  <ActivityIndicator size="large" color={COLORS.WHITE} />
                </View>
              )}
              {failedPhoto?.url && (
                <View style={styles.overlay}>
                  <Icon name="file-upload-off" size={35} color={COLORS.WHITE} />
                </View>
              )}
            </ImageBackground>
          </View>
        ) : (
          <View style={styles.imageWrapper}>
            <View style={styles.img}>
              <View style={styles.add}>
                <Icon name="add-circle" size={35} color={COLORS.WHITE} />
              </View>
            </View>
          </View>
        )}
      </TouchableOpacity>
      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() => selectImageHandler(CAMERA)}
        galleryOnPress={() => selectImageHandler(GALLERY)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: wp(27),
    height: wp(27),
    borderRadius: DEFAULT_BORDER_RADIUS,
    overflow: 'hidden',
  },
  imageWrapper: {
    flex: 1,
    borderRadius: DEFAULT_BORDER_RADIUS,
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
    borderWidth: 1,
  },
  imageStyle: {borderRadius: DEFAULT_BORDER_RADIUS},
  add: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loading: {zIndex: 50},
});

ImagePicker.propTypes = {
  url: PropTypes.string,
  changeHandler: PropTypes.func,
  label: PropTypes.string,
  photoId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};
