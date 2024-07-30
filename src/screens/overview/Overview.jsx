import {INTAKE} from '@actionTypes';
import {
  ErrorContainer,
  LoadingSpinner,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {useEffect, useReducer} from 'react';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {
  Condition,
  DamagedAreas,
  DriveStatus,
  Exterior,
  Fuel,
  Information,
  Interior,
  LicensePlate,
  Odometer,
  SaveData,
} from './components';
import {initialState, intakeReducer} from './reducer/overviewReducer';

export default function Overview() {
  const {
    data: job,
    isLoading: jobIsLoading,
    isError: jobHasError,
    isRefetching: jobIsRefetching,
    refetch: jobRefetch,
  } = useJobData();
  const {
    isLoading: intakeIsLoading,
    isError: intakeHasError,
    data: rawIntake,
    isRefetching: intakeIsRefetching,
    refetch: intakeRefetch,
  } = useGetQuery(
    QUERY_KEYS.GET_JOB_INTAKE(job?.job_id),
    API_ENDPOINTS.GET_JOB_INTAKE(job?.job_id),
    null,
    {enabled: !!job?.job_id},
  );
  const [intake, dispatch] = useReducer(intakeReducer, initialState);

  const intakeData = rawIntake?.data?.results[0];
  const images = job?.images;

  useEffect(() => {
    if (!intakeIsLoading && !!intakeData) {
      dispatch({type: INTAKE.UPDATE_ALL, payload: intakeData});
    }
    if (!jobIsLoading && images?.length > 0) {
      const validLabels = new Set([
        INTAKE.LICENSE_IMAGE,
        INTAKE.EXTERIOR_IMAGE,
        INTAKE.INTERIOR_IMAGE,
        INTAKE.ODOMETER_IMAGE,
      ]);

      const filteredImages = images.filter(
        img => validLabels.has(img?.label) && validLabels.has(img?.part_label),
      );

      filteredImages.forEach(img => {
        if (validLabels.has(img.label)) {
          dispatch({
            type: img.label,
            payload: img,
          });
        }
      });
    }
  }, [intakeIsLoading, intakeData, jobIsLoading, images]);

  function onRefresh() {
    jobRefetch();
    intakeRefetch();
  }

  if (jobHasError || intakeHasError) {
    return <ErrorContainer />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <LoadingSpinner isLoading={jobIsLoading || intakeIsLoading} />
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshController
            refreshing={jobIsRefetching || intakeIsRefetching}
            onRefresh={onRefresh}
          />
        }>
        <View style={styles.container}>
          <Information />
          <DamagedAreas
            intake={intake}
            dispatch={dispatch}
            jobId={job?.job_id}
          />
          <DriveStatus intake={intake} dispatch={dispatch} />
          <Condition intake={intake} dispatch={dispatch} />
          <LicensePlate intake={intake} dispatch={dispatch} />
          <Exterior intake={intake} dispatch={dispatch} />
          <Interior intake={intake} dispatch={dispatch} />
          <Odometer intake={intake} dispatch={dispatch} />
          <Fuel intake={intake} dispatch={dispatch} />
          <SaveData
            dispatch={dispatch}
            intake={intake}
            job={job}
            intakeData={intakeData}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  scrollView: {padding: 10, flex: 1},
  container: {gap: 18, paddingBottom: hp(6)},
});
