import {INTAKE} from '@actionTypes';
import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {ErrorContainer, LoadingSpinner} from 'common/components';
import {useJobData} from 'common/hooks';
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

const initialState = {
  condition: 0,
  drive_status: null,
  exterior_image: '',
  exterior_color: '',
  exterior_paint_code: '',
  exterior_trim_code: '',
  fuel_reserve: 0,
  interior_image: '',
  interior_color: '',
  interior_prod_date: null,
  license_image: '',
  license_expiry: null,
  license_plate: '',
  license_state: '',
  odometer_image: '',
  odometer_mileage: '',
  damaged_areas: [],
};

function intakeReducer(state, action) {
  switch (action.type) {
    case INTAKE.CONDITION:
      return {...state, condition: action.payload};
    case INTAKE.DRIVE_STATUS:
      return {...state, drive_status: action.payload};
    case INTAKE.EXTERIOR_IMAGE:
      return {
        ...state,
        exterior_image: {...state.exterior_image, url: action.payload},
      };
    case INTAKE.EXTERIOR_COLOR:
      return {...state, exterior_color: action.payload};
    case INTAKE.EXTERIOR_PAINT_CODE:
      return {...state, exterior_paint_code: action.payload};
    case INTAKE.EXTERIOR_TRIM_CODE:
      return {...state, exterior_trim_code: action.payload};
    case INTAKE.FUEL_RESERVE:
      return {...state, fuel_reserve: action.payload};
    case INTAKE.INTERIOR_IMAGE:
      return {
        ...state,
        interior_image: {...state.interior_image, url: action.payload},
      };
    case INTAKE.INTERIOR_COLOR:
      return {...state, interior_color: action.payload};
    case INTAKE.INTERIOR_PROD_DATE:
      return {...state, interior_prod_date: action.payload};
    case INTAKE.LICENSE_IMAGE:
      return {
        ...state,
        license_image: {...state.license_image, url: action.payload},
      };
    case INTAKE.LICENSE_EXPIRY:
      return {...state, license_expiry: action.payload};
    case INTAKE.LICENSE_PLATE:
      return {...state, license_plate: action.payload};
    case INTAKE.LICENSE_STATE:
      return {...state, license_state: action.payload};
    case INTAKE.ODOMETER_IMAGE:
      return {
        ...state,
        odometer_image: {...state.odometer_image, url: action.payload},
      };
    case INTAKE.ODOMETER_MILEAGE:
      return {...state, odometer_mileage: action.payload};
    case INTAKE.ADD_DAMAGED_AREA:
      return {
        ...state,
        damaged_areas: [...state.damaged_areas, action.payload],
      };

    case INTAKE.UPDATE_DAMAGED_AREA:
      return {
        ...state,
        damaged_areas: state.damaged_areas.map(area =>
          area.id === action.payload.id ? {...area, ...action.payload} : area,
        ),
      };

    case INTAKE.DELETE_DAMAGED_AREA:
      return {
        ...state,
        damaged_areas: state.damaged_areas.filter(
          area => area.id !== action.payload,
        ),
      };
    case INTAKE.UPDATE_ALL:
      const updatedDamagedAreas = [
        {
          id: 1,
          name:
            action.payload.damaged_areas?.find(area => area.id === 1)?.name ||
            '',
          area_no:
            action.payload.damaged_areas?.find(area => area.id === 1)
              ?.area_no || '',
        },
        {
          id: 2,
          name:
            action.payload.damaged_areas?.find(area => area.id === 2)?.name ||
            '',
          area_no:
            action.payload.damaged_areas?.find(area => area.id === 2)
              ?.area_no || '',
        },
        //? we only want 1st 12 ids in sorted order
        ...state.damaged_areas
          .sort((a, b) => a.id - b.id)
          .filter(
            item =>
              item.id !== 1 &&
              item.id !== 2 &&
              item.area_no !== '' &&
              item.name !== '',
          )
          .slice(0, 12),
      ];
      return {...state, ...action.payload, damaged_areas: updatedDamagedAreas};
  }
}

export default function Overview() {
  const {
    data: job,
    isLoading: jobIsLoading,
    isError: jobHasError,
  } = useJobData();
  const {
    isLoading: intakeIsLoading,
    isError: intakeHasError,
    data: rawIntake,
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

  if (jobHasError || intakeHasError) {
    return <ErrorContainer />;
  }

  // console.log(intake.damaged_areas);

  return (
    <SafeAreaView style={styles.safeArea}>
      <LoadingSpinner isLoading={jobIsLoading || intakeIsLoading} />
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <Information />
          <DamagedAreas intake={intake} dispatch={dispatch} />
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
            jobId={job?.job_id}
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
