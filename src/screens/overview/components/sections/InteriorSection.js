import {ImageUploadSheet} from '@common/components';
import {handleAddImagesPress} from '@helpers';
import React, {useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {ImageContainer} from '../ImageContainer';
import {VehicleConditionInputItem} from '../VehicleConditionInputItem';
import {VehicleConditionsWrapper} from '../VehicleConditionsWrapper';

export function InteriorSection({interiorData, setInteriorData}) {
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');
  const [open, setOpen] = useState(false);

  const refRBSheet = useRef();

  return (
    <VehicleConditionsWrapper headerTitle={'Interior'}>
      <View style={styles.licensePlateContainer}>
        <ImageContainer
          onPress={() => refRBSheet.current.open()}
          imageUrl={interiorData?.imageUrl}
        />

        <View style={styles.licensePlateContentContainer}>
          <VehicleConditionInputItem label={'Color'} value={'Black'} />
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

      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() =>
          handleAddImagesPress('camera', setInteriorData, refRBSheet)
        }
        galleryOnPress={() =>
          handleAddImagesPress('gallery', setInteriorData, refRBSheet)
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
