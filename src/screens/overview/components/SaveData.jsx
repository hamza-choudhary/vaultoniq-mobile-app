import {INTAKE} from '@actionTypes';
import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {
  API_ENDPOINTS,
  QUERY_KEYS,
  useDeleteMutation,
  usePostMutation,
  usePutMutation,
} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {Platform, StyleSheet, Text} from 'react-native';
import Toast from 'react-native-toast-message';

export function SaveData({intake, job, intakeData, dispatch}) {
  const jobId = job?.job_id;
  const taskId = job?.task_id;
  const {isPending: putIntakeIsPending, mutate: putIntakeMutate} =
    usePutMutation(
      API_ENDPOINTS.PUT_JOB_INTAKE(jobId, intake.id),
      successHandler,
      genericErrorHandler,
      {'Content-Type': 'multipart/form-data'},
    );
  const {isPending: postIntakeIsPending, mutate: postIntakeMutate} =
    usePostMutation(
      API_ENDPOINTS.POST_JOB_INTAKE(jobId),
      successHandler,
      genericErrorHandler,
      {'Content-Type': 'multipart/form-data'},
    );
  const {isPending: photosArePending, mutate: photosMutate} = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(taskId),
    photosSuccessHandler,
    genericErrorHandler,
    {'Content-Type': 'multipart/form-data'},
  );
  const {isPending: photoDeleteIsPending, mutateAsync: deleteMutateAsync} =
    useDeleteMutation();

  const {isPending: areaDeleteIsPending, mutate: areaDeleteMutate} =
    useDeleteMutation(null, genericErrorHandler);

  const queryClient = useQueryClient();

  function successHandler(data) {
    const response = data.data;
    dispatch({type: INTAKE.UPDATE_ALL, payload: response});
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_VEHICLE_UPDATED});
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_JOB_INTAKE(jobId),
      exact: true,
    });
  }

  async function photosSuccessHandler(_data, variables) {
    //FIXME: add bulk delete api
    //FIXME: need response new url ands ids on 201 status on every image upload
    //there is no need to revalidate as Job Api is very bulky. when user reopen the job it will revalidate
    const {successValues: deletedIds} = variables;

    const deletePromises = deletedIds.map(imgId =>
      deleteMutateAsync({
        deleteUrl: API_ENDPOINTS.DELETE_PHOTO({imgId, taskId}),
      }),
    );

    try {
      await Promise.all(deletePromises);
      dispatch({type: INTAKE.DELETE_PREV_PICTURES, payload: deletedIds});
      Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
    } catch (err) {
      Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
    }
  }

  const validLabels = new Set([
    INTAKE.LICENSE_IMAGE,
    INTAKE.EXTERIOR_IMAGE,
    INTAKE.INTERIOR_IMAGE,
    INTAKE.ODOMETER_IMAGE,
    'id',
    'damaged_areas',
  ]);

  function onPress() {
    const intakeFormData = new FormData();
    const imagesFormData = new FormData();
    const photosDeletedIds = [];
    const damagedAreaDeleteIds = [];

    Object.entries(intake).forEach(([key, value]) => {
      if (!validLabels.has(key)) {
        intakeFormData.append(key, value ?? '');
      } else if (value?.url?.startsWith('file')) {
        handleImages({
          key,
          value,
          imagesFormData,
          deletedIds: photosDeletedIds,
        });
      } else if (key === 'damaged_areas') {
        handleDamagedAreas({
          value,
          intakeFormData,
          deleteIds: damagedAreaDeleteIds,
        });
      }
    });

    if (intake.id) {
      putIntakeMutate({payload: intakeFormData});
    } else {
      postIntakeMutate({payload: intakeFormData});
    }

    if (damagedAreaDeleteIds.length > 0) {
      areaDeleteMutate({
        deleteUrl: API_ENDPOINTS.DELETE_DAMAGED_AREA(jobId),
        payload: {ids: [...damagedAreaDeleteIds]},
      });
    }

    if (imagesFormData._parts.length) {
      photosMutate({payload: imagesFormData, successValues: photosDeletedIds});
    }
  }

  const isAnyMutationPending =
    postIntakeIsPending ||
    putIntakeIsPending ||
    photosArePending ||
    photoDeleteIsPending ||
    areaDeleteIsPending;

  return (
    <Button
      onPress={isAnyMutationPending ? null : onPress}
      gradientColor={COLORS.BLUE_GRADIENT}
      isLoading={isAnyMutationPending}
      disabled={isAnyMutationPending}>
      <Text style={styles.text}>Save</Text>
    </Button>
  );
}

function handleImages({key, value, imagesFormData, deletedIds}) {
  if (value?.id) {
    deletedIds.push(value.id);
  }
  const uri =
    Platform.OS === 'android' ? value.url : value.url.replace('file://', '');

  imagesFormData.append('photos', {
    uri,
    type: 'image/jpeg',
    name: `${key}.jpg`,
  });
  imagesFormData.append('labels', key);
  imagesFormData.append('part_labels', key);
}

function handleDamagedAreas({value, intakeFormData, deleteIds}) {
  value.forEach((item, idx) => {
    if (item.name !== '' && item.area_no !== '') {
      //? if id is custom create new item
      if (isNaN(item.id)) {
        intakeFormData.append(`damaged_areas[${idx}][name]`, item.name);
        intakeFormData.append(`damaged_areas[${idx}][area_no]`, item.area_no);
      } else {
        //? update previous id
        intakeFormData.append(`damaged_areas[${idx}][id]`, item.id);
        intakeFormData.append(`damaged_areas[${idx}][name]`, item.name);
        intakeFormData.append(`damaged_areas[${idx}][area_no]`, item.area_no);
      }
    } else {
      if (item.id && !isNaN(item.id)) {
        //? items to delete
        deleteIds.push(item.id);
      }
    }
  });
}

const styles = StyleSheet.create({
  text: {
    fontFamily: FONTS.BASE,
    fontWeight: '700',
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
  },
});

SaveData.propTypes = {
  intake: PropTypes.object,
  job: PropTypes.object,
  intakeData: PropTypes.object,
  dispatch: PropTypes.func,
};
