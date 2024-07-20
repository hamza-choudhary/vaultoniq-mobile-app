import {INTAKE} from '@actionTypes';
import {Button} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {API_ENDPOINTS, usePutMutation} from '@services';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {Platform, StyleSheet, Text} from 'react-native';
import Toast from 'react-native-toast-message';

export function SaveData({intake, jobId, intakeData, dispatch}) {
  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_JOB_INTAKE(jobId, intake.id),
    successHandler,
    genericErrorHandler,
    {'Content-Type': 'multipart/form-data'},
  );

  const maxDamagedAreaId = Math.max(
    ...(intakeData?.damaged_areas?.map(item => item.id) || [0]),
  );

  function successHandler(data) {
    const response = data.data;
    dispatch({type: INTAKE.UPDATE_ALL, payload: response});
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_VEHICLE_UPDATED});
  }

  const validLabels = new Set([
    INTAKE.LICENSE_IMAGE,
    INTAKE.EXTERIOR_IMAGE,
    INTAKE.INTERIOR_IMAGE,
    INTAKE.ODOMETER_IMAGE,
    'id',
    'damaged_areas',
  ]);

  function onPress() {
    const intakeFormData = new FormData();
    const imagesFormData = new FormData();

    Object.entries(intake).forEach(([key, value]) => {
      if (!validLabels.has(key)) {
        intakeFormData.append(key, value || '');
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
      }
      if (key === 'damaged_areas') {
        let validValues = 1;
        value.forEach(item => {
          if (item.name !== '' && item.area_no !== '') {
            if (validValues <= maxDamagedAreaId) {
              intakeFormData.append(
                `damaged_areas[${validValues}][id]`,
                validValues,
              );
            }
            intakeFormData.append(
              `damaged_areas[${validValues}][name]`,
              item.name,
            );
            intakeFormData.append(
              `damaged_areas[${validValues}][area_no]`,
              item.area_no,
            );
            validValues++;
          }
        });

        for (let i = validValues; i <= 12; i++) {
          if (i <= maxDamagedAreaId) {
            intakeFormData.append(`damaged_areas[${i}][id]`, i);
          }
          intakeFormData.append(`damaged_areas[${i}][name]`, '');
          intakeFormData.append(`damaged_areas[${i}][area_no]`, '');
        }
      }
    });

    if (!isPending) {
      mutate({payload: intakeFormData});
    }
  }

  return (
    <Button
      onPress={onPress}
      gradientColor={COLORS.BLUE_GRADIENT}
      isLoading={isPending}>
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
  jobId: PropTypes.number,
  intakeData: PropTypes.object,
  dispatch: PropTypes.func,
};
