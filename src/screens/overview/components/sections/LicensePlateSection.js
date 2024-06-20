import {ImageUploadSheet} from '@common/components';
import {handleAddImagesPress} from '@helpers';
import React, {useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {ImageContainer} from '../ImageContainer';
import {VehicleConditionInputItem} from '../VehicleConditionInputItem';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';
import {saveImage} from '@helpers/mediaSavers';
import {CAMERA, GALLERY} from '@constants/general';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {uploadIntakeImage} from '@helpers/intakeImageUploader';

export function LicensePlateSection({
  licensePlateData,
  setLicensePlateData,
  mutate,
}) {
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState(
    licensePlateData?.expiryDate,
  );
  const [open, setOpen] = useState(false);

  const refRBSheet = useRef();

  const handleChange = (text, name) => {
    setLicensePlateData(prevData => ({
      ...prevData,
      [name]: text,
    }));
  };

  return (
    <VehicleConditionsWrapper headerTitle={'License Plate'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={licensePlateData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <VehicleConditionInputItem
            label={'License Number'}
            value={licensePlateData?.licenseNumber}
            handleChange={handleChange}
            name={'licenseNumber'}
          />
          <VehicleConditionInputItem
            label={'State'}
            value={licensePlateData?.state}
            handleChange={handleChange}
            name={'state'}
          />
          <VehicleConditionInputItem
            label={'Expires'}
            value={formattedDate}
            isDateItem={true}
            setOpen={setOpen}
          />

          <DatePicker
            modal
            mode="date"
            open={open}
            date={date}
            onConfirm={date => {
              setOpen(false);
              const year = date.getFullYear();
              const month = ('0' + (date.getMonth() + 1)).slice(-2); // Adding 1 because getMonth() returns 0-based month
              const day = ('0' + date.getDate()).slice(-2);

              const formattedDate = `${year}-${month}-${day}`;

              setDate(date);
              setFormattedDate(formattedDate);
              setLicensePlateData(prevData => ({
                ...prevData,
                expiryDate: formattedDate,
              }));
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        </View>
      </View>

      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={
          () =>
            uploadIntakeImage(
              CAMERA,
              'intake-license-plate',
              refRBSheet,
              mutate,
              setLicensePlateData,
            )
          // handleAddImagesPress('camera', setLicensePlateData, refRBSheet)
        }
        galleryOnPress={() =>
          // handleAddImagesPress('gallery', setLicensePlateData, refRBSheet)
          uploadIntakeImage(
            GALLERY,
            'intake-license-plate',
            refRBSheet,
            mutate,
            setLicensePlateData,
          )
        }
      />
    </VehicleConditionsWrapper>
  );
}

const styles = StyleSheet.create({
  licensePlateContainer: {
    flexDirection: 'row',
    gap: wp('3%'),
  },
  licensePlateContentContainer: {
    flex: 0.7,
    gap: 12,
  },
});
