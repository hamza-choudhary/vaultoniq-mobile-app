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
  useDeleteMutation,
  useGetQuery,
  usePostMutation,
  usePutMutation,
} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {AppButton, ErrorContainer, LoadingSpinner} from '@common/components';

export function VehicleConditions({jobId, taskId, isParentLoading, images}) {
  const [damagedAreas, setDamagedAreas] = useState([]);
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
    error: putError,
  } = usePutMutation(
    API_ENDPOINTS.UPDATE_JOB_INTAKE(jobId, intakeId),
    ({data}) => {
      //on success
      Alert.alert('Intake data saved');
    },
    null,
    {'Content-Type': 'multipart/form-data'},
  );

  console.log('putIsPending: ', putIsPending);
  console.log('isPutError: ', isPutError);
  console.log('putError: ', JSON.stringify(putError, null, 2));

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
    },
    error => {
      console.log('postMutationError: ', error);
    },
    {
      'Content-Type': 'multipart/form-data',
    },
  );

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

  useEffect(() => {
    // Iterate through the images array and populate the state variables with corresponding image URLs
    images?.forEach(image => {
      switch (image?.label) {
        case 'intake-license-plate':
          setLicensePlateData(prevData => ({
            ...prevData,
            imageUrl: image?.url,
          }));
          break;
        case 'intake-exterior':
          setExteriorData(prevData => ({
            ...prevData,
            imageUrl: image?.url,
          }));
          break;
        case 'intake-interior':
          setInteriorData(prevData => ({
            ...prevData,
            imageUrl: image?.url,
          }));
          break;
        case 'intake-odometer':
          setOdometerData(prevData => ({
            ...prevData,
            imageUrl: image?.url,
          }));
          break;
        default:
          break;
      }
    });
  }, [images]);

  const handleSaveIntake = () => {
    const formData = new FormData();
    formData.append('condition', condition);
    formData.append('drive_status', driveStatus);
    formData.append('exterior_color', exteriorData.color);
    formData.append('exterior_paint_code', exteriorData.paintCode);
    formData.append('exterior_trim_code', exteriorData.trimCode);
    formData.append('fuel_reserve', fuel);
    formData.append('interior_color', interiorData.color);
    formData.append('interior_prod_date', interiorData.productionDate);
    formData.append('license_expiry', licensePlateData.expiryDate);
    formData.append('license_plate', licensePlateData.licenseNumber);
    formData.append('license_state', licensePlateData.state);
    formData.append('odometer_mileage', odometerData.mileageIn);

    // add damaged areas to thw form data
    damagedAreas.forEach((item, index) => {
      if (item.area_no && item.name) {
        if (item.id) formData.append(`damaged_areas[${index}][id]`, item.id);
        formData.append(`damaged_areas[${index}][area_no]`, item.area_no);
        formData.append(`damaged_areas[${index}][name]`, item.name);
      }
    });

    // save intake
    putMutate({
      payload: formData,
    });
  };

  const deleteOnSucess = (uploadIntakeImage, ...args) => {
    if (typeof uploadIntakeImage === 'function') {
      uploadIntakeImage(...args);
    } else {
      console.error('Provided argument is not a function');
    }
  };

  const {
    data: deleteData,
    isPending: deleteIsPending,
    mutate: deleteMutate,
    isError: isDeleteError,
    error: deleteError,
  } = useDeleteMutation(deleteOnSucess);

  if (isGetError) {
    return <ErrorContainer />;
  }

  if (isLoading) {
    return (
      <LoadingSpinner
        isLoading={isParentLoading ? isParentLoading : true}
        hasBackground={true}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* loading for image upload */}
        {/* <LoadingSpinner isLoading={postIsPending} /> */}
        <SelectDamagedArea
          setDamagedAreas={setDamagedAreas}
          data={getData?.data?.results[0]?.damaged_areas}
        />

        <DriveStatusSection
          driveStatus={driveStatus}
          setDriveStatus={setDriveStatus}
        />
        <ConditionSection condition={condition} setCondition={setCondition} />
        <LicensePlateSection
          licensePlateData={licensePlateData}
          setLicensePlateData={setLicensePlateData}
          mutate={postMutate}
          postIsPending={postIsPending}
          images={images}
          deleteMutate={deleteMutate}
          deleteOnSucess={deleteOnSucess}
          taskId={taskId}
        />
        <ExteriorSectionOverview
          exteriorData={exteriorData}
          setExteriorData={setExteriorData}
          mutate={postMutate}
          postIsPending={postIsPending}
          images={images}
          deleteMutate={deleteMutate}
          deleteOnSucess={deleteOnSucess}
          taskId={taskId}
        />
        <InteriorSection
          interiorData={interiorData}
          setInteriorData={setInteriorData}
          mutate={postMutate}
          postIsPending={postIsPending}
          images={images}
          deleteMutate={deleteMutate}
          deleteOnSucess={deleteOnSucess}
          taskId={taskId}
        />
        <OdometerSection
          odometerData={odometerData}
          setOdometerData={setOdometerData}
          mutate={postMutate}
          postIsPending={postIsPending}
          images={images}
          deleteMutate={deleteMutate}
          deleteOnSucess={deleteOnSucess}
          taskId={taskId}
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
