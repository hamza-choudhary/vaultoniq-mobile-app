import {INTAKE} from '@actionTypes';
import {dateToString} from '@helpers';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {DateInputField} from './DateInputField';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function LicensePlate({intake, dispatch}) {
  function onPress(type, value) {
    dispatch({type, payload: value});
  }

  return (
    <Card heading="license plate">
      <View style={styles.container}>
        <ImagePicker
          label={INTAKE.LICENSE_IMAGE}
          url={intake?.license_image?.url}
          photoId={intake?.license_image?.id}
          changeHandler={value => onPress(INTAKE.LICENSE_IMAGE, value)}
        />
        <View style={styles.content}>
          <InputField
            label="License Number"
            value={intake?.license_plate}
            onChangeText={value => onPress(INTAKE.LICENSE_PLATE, value)}
          />
          <InputField
            label="State"
            value={intake?.license_state}
            onChangeText={value => onPress(INTAKE.LICENSE_STATE, value)}
          />
          <DateInputField
            value={intake?.license_expiry}
            onChange={value =>
              onPress(INTAKE.LICENSE_EXPIRY, dateToString(value))
            }
            label="Expiry"
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', gap: 10},
  content: {flex: 1, gap: 10},
});

LicensePlate.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
