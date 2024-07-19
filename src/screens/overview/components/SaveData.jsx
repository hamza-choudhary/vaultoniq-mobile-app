import {INTAKE} from '@actionTypes';
import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {Platform, StyleSheet, Text} from 'react-native';

export function SaveData({intake}) {
  const validLabels = new Set([
    INTAKE.LICENSE_IMAGE,
    INTAKE.EXTERIOR_IMAGE,
    INTAKE.INTERIOR_IMAGE,
    INTAKE.ODOMETER_IMAGE,
    'id',
  ]);

  function onPress() {
    const intakeFormData = new FormData();
    const imagesFormData = new FormData();

    Object.entries(intake).forEach(([key, value]) => {
      if (!validLabels.has(key)) {
        intakeFormData.append(key, value);
      } else if (value?.url && !value.url.startsWith('http:')) {
        const uri =
          Platform.OS === 'android'
            ? value.url
            : value.url.replace('file://', '');

        imagesFormData.append('photos', {
          uri,
          type: 'image/jpeg',
          name: `${key}.jpg`,
        });
        imagesFormData.append('labels', key);
        imagesFormData.append('part_labels', key);
      } else if (key === INTAKE.DAMAGED_AREAS) {
        //? for damaged areas
        for (let i = 1; i <= 12; i++) {
          intakeFormData.append(`damaged_areas[${i}][id]`, i);
          intakeFormData.append(
            `damaged_areas[${i}][name]`,
            value[i]?.name || '',
          );
          intakeFormData.append(
            `damaged_areas[${i}][area_no]`,
            value[i]?.area_no || '',
          );
        }
      }
    });
    //TODO: run a loop 12 for damaged area
    console.log(intakeFormData);
  }

  return (
    <Button onPress={onPress} gradientColor={COLORS.BLUE_GRADIENT}>
      <Text style={styles.text}>Save</Text>
    </Button>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: FONTS.BASE,
    fontWeight: '700',
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
  },
});

SaveData.propTypes = {
  intake: PropTypes.object,
};
