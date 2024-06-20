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

export function OdometerSection({odometerData, setOdometerData, mutate}) {
  const refRBSheet = useRef();

  return (
    <VehicleConditionsWrapper headerTitle={'Odometer'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={odometerData?.imageUrl}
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
        cameraOnPress={
          () =>
            uploadIntakeImage(
              CAMERA,
              'intake-odometer',
              refRBSheet,
              mutate,
              setOdometerData,
            )
          // handleAddImagesPress('camera', setOdometerData, refRBSheet)
        }
        galleryOnPress={() =>
          // handleAddImagesPress('gallery', setOdometerData, refRBSheet)
          uploadIntakeImage(
            GALLERY,
            'intake-odometer',
            refRBSheet,
            mutate,
            setOdometerData,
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
