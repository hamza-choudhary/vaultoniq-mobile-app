import {
  ErrorContainer,
  ErrorMessage,
  LoadingSpinner,
  PrimaryButton,
} from '@common/components';
import {useJobData, usePhotos} from '@common/hooks';
import {COLORS, MESSAGES, PHOTOS_DAMAGED, PHOTOS_INTERIOR} from '@constants';
import {PhotosScreenContext} from '@contexts';
import {createPhotosFormData} from '@helpers';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {ExteriorSection} from './components/ExteriorSection';
import {PhotosSection} from './components/PhotosSection';

export default function Photos() {
  return (
    <PhotosScreenContext>
      <SafeAreaView style={styles.container}>
        <Screen />
      </SafeAreaView>
    </PhotosScreenContext>
  );
}

function Screen() {
  const {isError, data: job, isLoading} = useJobData();
  const {photos} = usePhotos();
  const queryClient = useQueryClient();

  const {
    isError: isUploadError,
    isPending: isUploadPending,
    mutate,
  } = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(job?.task_id),
    successHandler,
    null,
    {'Content-Type': 'multipart/form-data'},
  );

  function submitHandler() {
    const formData = createPhotosFormData(photos);

    if (!job?.task_id || formData._parts.length === 0 || isUploadPending) {
      return;
    }

    mutate({payload: formData});
  }

  function successHandler(data) {
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    //FIXME: add toaster
  }

  if (isError) {
    <ErrorContainer />;
  }

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.subContainer}>
          <ExteriorSection />
          <PhotosSection title={'Interior'} category={PHOTOS_INTERIOR} />
          <PhotosSection title={'Damaged'} category={PHOTOS_DAMAGED} />
          <View style={styles.button}>
            <ErrorMessage message={isUploadError ? MESSAGES.ERRORS.API : ''} />
            <PrimaryButton
              onPress={submitHandler}
              title="Save photos"
              isLoading={isUploadPending}
            />
          </View>
        </View>
      </ScrollView>
      <LoadingSpinner isLoading={isLoading} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: hp('2.25%'),
  },
  subContainer: {
    flex: 1,
    gap: 20,
  },
  button: {
    gap: 5,
  },
});
