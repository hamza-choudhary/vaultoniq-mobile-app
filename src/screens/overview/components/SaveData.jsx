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
import {StyleSheet, Text} from 'react-native';
import Toast from 'react-native-toast-message';

export function SaveData({intake, job, dispatch}) {
  const jobId = job?.job_id;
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
    const damagedAreaDeleteIds = [];

    Object.entries(intake).forEach(([key, value]) => {
      if (!validLabels.has(key)) {
        intakeFormData.append(key, value ?? '');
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
  }

  const isAnyMutationPending =
    postIntakeIsPending || putIntakeIsPending || areaDeleteIsPending;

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
  dispatch: PropTypes.func,
};
