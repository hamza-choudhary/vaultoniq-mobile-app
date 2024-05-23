import React, {useRef} from 'react';
import {Image, StyleSheet, Text, TextInput, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
} from '../../../constants/ui';
import VehicleConditionsWrappper from '../VehicleConditionsWrappper';

import {handleAddImagesPress} from '../../../helpers/handleAddImagePress';
import ImageUploadOptionsSheet from '../../../screens/photos/components/ImageUploadOptionsSheet';
import ImageContainer from '../ImageContainer';

const OdometerSection = ({odometerData, setOdometerData}) => {
  const refRBSheet = useRef();

  return (
    <VehicleConditionsWrappper headerTitle={'Odometer'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={odometerData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <View style={styles.licensePlateContentItem}>
            <Text style={styles.licensePlateContentItemLabel}>Mileage In</Text>
            <TextInput
              value="91,308"
              style={styles.licensePlateContentItemInput}
            />
          </View>
        </View>
      </View>

      <ImageUploadOptionsSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() =>
          handleAddImagesPress('camera', setOdometerData, refRBSheet)
        }
        galleryOnPress={() =>
          handleAddImagesPress('gallery', setOdometerData, refRBSheet)
        }
      />
    </VehicleConditionsWrappper>
  );
};

export default OdometerSection;

const styles = StyleSheet.create({
  //   License plate styles
  licensePlateContainer: {
    flexDirection: 'row',
    gap: wp('3%'),
  },
  licensePlateContentContainer: {
    flex: 0.7,
    gap: 12,
    // backgroundColor: 'tomato',
  },
  licensePlateContentItem: {
    gap: 7,
  },
  licensePlateContentItemLabel: {
    // fontSize: hp('1.75%'),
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
