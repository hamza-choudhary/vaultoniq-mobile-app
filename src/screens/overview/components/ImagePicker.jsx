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
import {useRef} from 'react';
import {Alert, StyleSheet, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function ImagePicker({url, changeHandler, label, photoId}) {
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

  function pressHandler() {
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

  function postDispatch(dispatchData) {
    changeHandler(dispatchData.payload.url);
    uploadImage(dispatchData.payload.url);
  }

  async function selectImageHandler(sourceType) {
    try {
      await saveImage(sourceType, null, postDispatch, null);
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
      photoId: photoId,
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

  function deleteImageSuccessHandler() {
    //FIXME: remove
    console.log('pictuere delete', photoId);
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
  }

  async function handlePostPhotosError(_data, variables) {
    const {errorValue} = variables;
    if (!errorValue?.url) {
      return;
    }

    try {
      await PhotoQueueService.savePhotoToUploadQueue(job?.task_id, errorValue);
    } catch (error) {
      Toast.show({type: 'error', text2: MESSAGES.ERROR_PHOTO_QUEUE});
    }
  }

  const isLoading = postIsPending || deleteIsPending;

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={pressHandler}>
        <FastImage
          style={styles.img}
          source={{
            uri: url,
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.cover}>
          {!url && (
            <View style={styles.add}>
              <Icon name="add-circle" size={35} color={COLORS.WHITE} />
            </View>
          )}
        </FastImage>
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
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
    borderWidth: 1,
  },
  add: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});

ImagePicker.propTypes = {
  url: PropTypes.string,
  changeHandler: PropTypes.func,
  label: PropTypes.string,
  photoId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};
