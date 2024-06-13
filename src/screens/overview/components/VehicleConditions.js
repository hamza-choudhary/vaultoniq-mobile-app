import {COLORS} from '@constants';
import React, {useEffect, useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {
  ConditionSection,
  DriveStatusSection,
  ExteriorSectionOverview,
  FuelSection,
  InteriorSection,
  LicensePlateSection,
  OdometerSection,
  SelectDamagedArea,
} from './sections';
import {
  useGetQuery,
  usePostMutation,
  usePutMutation,
} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {AppButton, ErrorContainer, LoadingSpinner} from '@common/components';

export function VehicleConditions({jobId, taskId}) {
  const [driveStatus, setDriveStatus] = useState('');
  const [condition, setCondition] = useState(0);
  const [fuel, setFuel] = useState(0);
  const [licensePlateData, setLicensePlateData] = useState({
    imageUrl: '',
    licenseNumber: '',
    state: '',
    expiryDate: '',
  });
  const [exteriorData, setExteriorData] = useState({
    imageUrl: '',
    color: '',
    paintCode: '',
    trimCode: '',
  });
  const [interiorData, setInteriorData] = useState({
    imageUrl: '',
    color: '',
    productionDate: '',
  });
  const [odometerData, setOdometerData] = useState({
    imageUrl: '',
    mileageIn: '',
  });

  const {
    data: getData,
    isLoading,
    isError: isGetError,
    error,
  } = useGetQuery(
    QUERY_KEYS.GET_JOB_INTAKES(jobId),
    API_ENDPOINTS.GET_JOB_INTAKES(jobId),
  );

  const intakeId = getData?.data?.results[0]?.id;

  const {
    mutate: putMutate,
    data: putData,
    isPending: putIsPending,
    isError: isPutError,
  } = usePutMutation(
    API_ENDPOINTS.UPDATE_JOB_INTAKE(jobId, intakeId),
    ({data}) => {
      //on success
      Alert.alert('Intake data saved');
    },
  );

  const {
    mutate: postMutate,
    data: postData,
    isPending: postIsPending,
    isError: isPostError,
    error: postError,
  } = usePostMutation(
    API_ENDPOINTS.POST_JOB_PHOTOS(taskId),
    data => {
      //post on success
      Alert.alert('image uploaded');
      console.log('postMutationData: ', data);
    },
    error => {
      console.log('postMutationError: ', error);
    },
    {
      'Content-Type': 'multipart/form-data',
    },
  );

  // console.log('postData: ', postData);
  // console.log('isPostError: ', isPostError);
  // console.log('postIsPending: ', postIsPending);
  // console.log('postError: ', postError);

  // console.log('getData: ', getData?.data);
  // console.log('isLoading: ', isLoading);
  // console.log('isGetError: ', isGetError);
  // console.log('error: ', error);

  // console.log('odometerData in parent: ', odometerData);

  useEffect(() => {
    const intakeData = getData?.data?.results[0];
    const driveStatusData = intakeData?.drive_status;
    const conditionData = intakeData?.condition;
    const feulData = intakeData?.fuel_reserve;
    const licensePlateData = {
      imageUrl: '',
      licenseNumber: intakeData?.license_plate,
      state: intakeData?.license_state,
      expiryDate: intakeData?.license_expiry,
    };
    const exteriorData = {
      imageUrl: '',
      color: intakeData?.exterior_color,
      paintCode: intakeData?.exterior_paint_code,
      trimCode: intakeData?.exterior_trim_code,
    };
    const interiorData = {
      imageUrl: '',
      color: intakeData?.interior_color,
      productionDate: intakeData?.interior_prod_date,
    };
    const odometerData = {
      imageUrl: '',
      mileageIn: intakeData?.odometer_mileage,
    };
    if (driveStatusData) setDriveStatus(driveStatusData);
    if (conditionData) setCondition(conditionData);
    if (feulData) setFuel(feulData);
    if (licensePlateData) setLicensePlateData(licensePlateData);
    if (exteriorData) setExteriorData(exteriorData);
    if (interiorData) setInteriorData(interiorData);
    if (odometerData) setOdometerData(odometerData);
  }, [getData]);

  const handleSaveIntake = () => {
    // save intake
    putMutate({
      payload: {
        condition: condition,
        drive_status: driveStatus,
        exterior_color: exteriorData.color,
        exterior_paint_code: exteriorData.paintCode,
        exterior_trim_code: exteriorData.trimCode,
        fuel_reserve: fuel,
        interior_color: interiorData.color,
        interior_prod_date: interiorData.productionDate,
        license_expiry: licensePlateData.expiryDate,
        license_plate: licensePlateData.licenseNumber,
        license_state: licensePlateData.state,
        odometer_mileage: odometerData.mileageIn,
      },
    });
  };

  if (isGetError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    return <LoadingSpinner isLoading={true} hasBackground={true} />;
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SelectDamagedArea />

        <DriveStatusSection
          driveStatus={driveStatus}
          setDriveStatus={setDriveStatus}
        />
        <ConditionSection condition={condition} setCondition={setCondition} />
        <LicensePlateSection
          licensePlateData={licensePlateData}
          setLicensePlateData={setLicensePlateData}
          mutate={postMutate}
        />
        <ExteriorSectionOverview
          exteriorData={exteriorData}
          setExteriorData={setExteriorData}
        />
        <InteriorSection
          interiorData={interiorData}
          setInteriorData={setInteriorData}
        />
        <OdometerSection
          odometerData={odometerData}
          setOdometerData={setOdometerData}
        />
        <FuelSection fuel={fuel} setFuel={setFuel} />

        <AppButton
          btnText={'Save data'}
          onPress={handleSaveIntake}
          isLoading={putIsPending}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },
});
