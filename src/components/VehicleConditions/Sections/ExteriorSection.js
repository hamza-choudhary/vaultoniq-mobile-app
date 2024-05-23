import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {handleAddImagesPress} from '../../../helpers/handleAddImagePress';
import ImageUploadOptionsSheet from '../../../screens/photos/components/ImageUploadOptionsSheet';
import ImageContainer from '../ImageContainer';
import VehicleConditionInputItem from '../VehicleConditionInputItem';
import VehicleConditionsWrappper from '../VehicleConditionsWrappper';

const ExteriorSection = ({exteriorData, setExteriorData}) => {
  const refRBSheet = useRef();
  return (
    <VehicleConditionsWrappper headerTitle={'Exterior'}>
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

      <ImageUploadOptionsSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() =>
          handleAddImagesPress('camera', setExteriorData, refRBSheet)
        }
        galleryOnPress={() =>
          handleAddImagesPress('gallery', setExteriorData, refRBSheet)
        }
      />
    </VehicleConditionsWrappper>
  );
};

export default ExteriorSection;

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
