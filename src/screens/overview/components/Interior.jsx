import {INTAKE} from '@actionTypes';
import {dateToString} from '@helpers';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {DateInputField} from './DateInputField';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function Interior({intake, dispatch}) {
  function onPress(type, value) {
    dispatch({type, payload: value});
  }
  return (
    <Card heading="interior">
      <View style={styles.container}>
        <ImagePicker
          label={INTAKE.INTERIOR_IMAGE}
          url={intake?.interior_image?.url}
          photoId={intake?.interior_image?.id}
          changeHandler={value => onPress(INTAKE.INTERIOR_IMAGE, value)}
        />
        <View style={styles.content}>
          <InputField
            label="Color"
            value={intake?.interior_color}
            onChangeText={value => onPress(INTAKE.INTERIOR_COLOR, value)}
          />
          <DateInputField
            label="Production Date"
            value={intake?.interior_prod_date}
            onChange={value =>
              onPress(INTAKE.INTERIOR_PROD_DATE, dateToString(value))
            }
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

Interior.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
