import {ImageUploadSheet} from '@common/components';
import {handleAddImagesPress} from '@helpers';
import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {ImageContainer} from '../ImageContainer';
import {VehicleConditionInputItem} from '../VehicleConditionInputItem';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';
import {saveImage} from '@helpers/mediaSavers';
import {CAMERA, GALLERY} from '@constants/general';
import {uploadIntakeImage} from '@helpers/intakeImageUploader';

export function InteriorSection({
  interiorData,
  setInteriorData,
  mutate,
  images,
  deleteMutate,
  deleteOnSucess,
  taskId,
}) {
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    setFormattedDate(interiorData.productionDate);
  }, [interiorData]);

  const [open, setOpen] = useState(false);

  const refRBSheet = useRef();

  const handleChange = (text, name) => {
    setInteriorData(prevData => ({
      ...prevData,
      [name]: text,
    }));
  };

  const handleImagePress = variant => {
    let mediaType;
    if (variant === 'camera') {
      mediaType = CAMERA;
    } else if (variant === 'gallery') {
      mediaType = GALLERY;
    }
    // check if dupliacte image with label already exits
    const existingImage = images.find(
      image => image.label === 'intake-interior',
    );

    if (existingImage) {
      deleteOnSucess(
        uploadIntakeImage,
        mediaType,
        'intake-interior',
        refRBSheet,
        mutate,
        setInteriorData,
      );

      deleteMutate({
        deleteUrl: `/tasks/${taskId}/media/${existingImage.id}/`,
      });
    }

    uploadIntakeImage(
      mediaType,
      'intake-interior',
      refRBSheet,
      mutate,
      setInteriorData,
    );
  };

  return (
    <VehicleConditionsWrapper headerTitle={'Interior'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={interiorData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <VehicleConditionInputItem
            label={'Color'}
            value={interiorData?.color}
            handleChange={handleChange}
            name={'color'}
          />
          <VehicleConditionInputItem
            label={'Production Date'}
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
              setInteriorData(prevData => ({
                ...prevData,
                productionDate: formattedDate,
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
        cameraOnPress={() => handleImagePress('camera')}
        galleryOnPress={() => handleImagePress('gallery')}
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
