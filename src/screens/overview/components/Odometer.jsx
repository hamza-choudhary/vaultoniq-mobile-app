import {INTAKE} from '@actionTypes';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function Odometer({intake, dispatch}) {
  function onPress(type, value) {
    dispatch({type, payload: value});
  }
  return (
    <Card heading="odometer">
      <View style={styles.container}>
        <ImagePicker
          label={INTAKE.ODOMETER_IMAGE}
          url={intake?.odometer_image.url}
          photoId={intake?.odometer_image?.id}
          changeHandler={value => onPress(INTAKE.ODOMETER_IMAGE, value)}
        />
        <View style={styles.content}>
          <InputField
            label="Mileage In"
            value={intake?.odometer_mileage}
            onChangeText={value => onPress(INTAKE.ODOMETER_MILEAGE, value)}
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

Odometer.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
