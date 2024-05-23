import React, {useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {handleAddImagesPress} from '../../../helpers/handleAddImagePress';
import ImageUploadOptionsSheet from '../../../screens/photos/components/ImageUploadOptionsSheet';
import ImageContainer from '../ImageContainer';
import VehicleConditionInputItem from '../VehicleConditionInputItem';
import VehicleConditionsWrappper from '../VehicleConditionsWrappper';

const LicensePlateSection = ({licensePlateData, setLicensePlateData}) => {
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');
  const [open, setOpen] = useState(false);

  const refRBSheet = useRef();

  return (
    <VehicleConditionsWrappper headerTitle={'License Plate'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={licensePlateData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <VehicleConditionInputItem
            label={'License Number'}
            value={'7RUD665'}
          />
          <VehicleConditionInputItem label={'State'} value={'CA'} />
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
              const formattedDate = date.toLocaleDateString('en-US', {
                month: '2-digit',
                year: 'numeric',
              });
              console.log(formattedDate);
              setDate(date);
              setFormattedDate(formattedDate);
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        </View>
      </View>

      <ImageUploadOptionsSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() =>
          handleAddImagesPress('camera', setLicensePlateData, refRBSheet)
        }
        galleryOnPress={() =>
          handleAddImagesPress('gallery', setLicensePlateData, refRBSheet)
        }
      />
    </VehicleConditionsWrappper>
  );
};

export default LicensePlateSection;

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
