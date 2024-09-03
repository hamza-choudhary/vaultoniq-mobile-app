import {Button} from '@common/components';
import {useJobData, usePhotos} from '@common/hooks';
import {COLORS, FONTS, MESSAGES} from '@constants';
import {createPhotosFormData} from '@helpers';
import {
  API_ENDPOINTS,
  QUERY_KEYS,
  useDeleteMutation,
  usePostMutation,
} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Toast from 'react-native-toast-message';

export function SavePhotos() {
  const {data: job} = useJobData();
  const {photos} = usePhotos();
  const queryClient = useQueryClient();

  const {isPending: isUploadPending, mutate: postMutate} = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(job?.task_id),
    successHandler,
    genericErrorHandler,
    {'Content-Type': 'multipart/form-data'},
  );

  const {isPending: deleteIsPending, mutate: deleteMutate} = useDeleteMutation(
    deleteSuccessHandler,
    genericErrorHandler,
  );

  function submitHandler() {
    const {formData, exteriorIds} = createPhotosFormData(photos);
    if (!job?.task_id || formData._parts.length === 0 || isUploadPending) {
      return;
    }
    postMutate({payload: formData, successValues: exteriorIds});
  }

  function successHandler(_data, variables) {
    const {successValues: exteriorIds} = variables;
    if (exteriorIds?.length > 0) {
      deleteMutate({
        deleteUrl: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(job?.task_id),
        payload: {photo_ids: exteriorIds},
      });
    }
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_UPLOAD_PICTURES});
  }

  function deleteSuccessHandler() {
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
  }

  return (
    <View style={styles.button}>
      <Button
        onPress={submitHandler}
        isLoading={isUploadPending || deleteIsPending}
        disabled={isUploadPending || deleteIsPending}
        gradientColor={COLORS.BLUE_GRADIENT}>
        <Text style={styles.buttonText}>Save photos</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {gap: 5},
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '600', color: COLORS.WHITE},
});
