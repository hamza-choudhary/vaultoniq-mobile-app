import {ImageUploadSheet} from '@common/components';
import {handleAddImagesPress} from '@helpers';
import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {ImageContainer} from '../ImageContainer';
import {VehicleConditionInputItem} from '../VehicleConditionInputItem';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';

export function ExteriorSectionOverview({exteriorData, setExteriorData}) {
  const refRBSheet = useRef();
  return (
    <VehicleConditionsWrapper headerTitle={'Exterior'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={exteriorData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <VehicleConditionInputItem label={'Color'} value={'Grey'} />
          <VehicleConditionInputItem label={'Paint Code'} value={'PAU'} />
          <VehicleConditionInputItem label={'Trim Code'} value={'DLXL'} />
        </View>
      </View>

      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() =>
          handleAddImagesPress('camera', setExteriorData, refRBSheet)
        }
        galleryOnPress={() =>
          handleAddImagesPress('gallery', setExteriorData, refRBSheet)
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
