import {ImageUploadSheet} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONT_SIZE, FONTS} from '@constants';
import {handleAddImagesPress} from '@helpers';
import React, {useRef} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {ImageContainer} from '../ImageContainer';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';
import {saveImage} from '@helpers/mediaSavers';
import {CAMERA, GALLERY} from '@constants/general';
import {uploadIntakeImage} from '@helpers/intakeImageUploader';

export function OdometerSection({
  odometerData,
  setOdometerData,
  mutate,
  postIsPending,
  images,
  deleteMutate,
  deleteOnSucess,
  taskId,
}) {
  const refRBSheet = useRef();

  const handleImagePress = variant => {
    let mediaType;
    if (variant === 'camera') {
      mediaType = CAMERA;
    } else if (variant === 'gallery') {
      mediaType = GALLERY;
    }
    // check if dupliacte image with label already exits
    const existingImage = images.find(
      image => image.label === 'intake-odometer',
    );

    if (existingImage) {
      deleteOnSucess(
        uploadIntakeImage,
        mediaType,
        'intake-odometer',
        refRBSheet,
        mutate,
        setOdometerData,
      );

      deleteMutate({
        deleteUrl: `/tasks/${taskId}/media/${existingImage.id}/`,
      });
    }

    uploadIntakeImage(
      mediaType,
      'intake-odometer',
      refRBSheet,
      mutate,
      setOdometerData,
    );
  };

  return (
    <VehicleConditionsWrapper headerTitle={'Odometer'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={odometerData?.imageUrl}
          postIsPending={postIsPending}
        />

        <View style={styles.licensePlateContentContainer}>
          <View style={styles.licensePlateContentItem}>
            <Text style={styles.licensePlateContentItemLabel}>Mileage In</Text>
            <TextInput
              value={odometerData?.mileageIn}
              style={styles.licensePlateContentItemInput}
              onChangeText={text =>
                setOdometerData(prevData => ({
                  ...prevData,
                  mileageIn: text,
                }))
              }
            />
          </View>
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
  licensePlateContentItem: {
    gap: 7,
  },
  licensePlateContentItemLabel: {
    color: COLORS.DEFAULT_BORDER,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  licensePlateContentItemInput: {
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    paddingVertical: hp('0.25%'),
    paddingHorizontal: hp('1.25%'),
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
});
