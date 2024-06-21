import {ImageUploadSheet} from '@common/components';
import {handleAddImagesPress} from '@helpers';
import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {ImageContainer} from '../ImageContainer';
import {VehicleConditionInputItem} from '../VehicleConditionInputItem';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';
import {uploadIntakeImage} from '@helpers/intakeImageUploader';
import {CAMERA, GALLERY} from '@constants/general';

export function ExteriorSectionOverview({
  exteriorData,
  setExteriorData,
  mutate,
  images,
  deleteMutate,
  deleteOnSucess,
  taskId,
}) {
  const refRBSheet = useRef();

  const handleChange = (text, name) => {
    setExteriorData(prevData => ({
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
      image => image.label === 'intake-exterior',
    );

    if (existingImage) {
      deleteOnSucess(
        uploadIntakeImage,
        mediaType,
        'intake-exterior',
        refRBSheet,
        mutate,
        setExteriorData,
      );

      deleteMutate({
        deleteUrl: `/tasks/${taskId}/media/${existingImage.id}/`,
      });
    }

    uploadIntakeImage(
      mediaType,
      'intake-exterior',
      refRBSheet,
      mutate,
      setExteriorData,
    );
  };

  return (
    <VehicleConditionsWrapper headerTitle={'Exterior'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={exteriorData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <VehicleConditionInputItem
            label={'Color'}
            value={exteriorData?.color}
            handleChange={handleChange}
            name={'color'}
          />
          <VehicleConditionInputItem
            label={'Paint Code'}
            value={exteriorData?.paintCode}
            handleChange={handleChange}
            name={'paintCode'}
          />
          <VehicleConditionInputItem
            label={'Trim Code'}
            value={exteriorData?.trimCode}
            handleChange={handleChange}
            name={'trimCode'}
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
