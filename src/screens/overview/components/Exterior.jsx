import {INTAKE} from '@actionTypes';
import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function Exterior({intake, dispatch}) {
  function onPress(type, value) {
    dispatch({type, payload: value});
  }

  return (
    <Card heading="exterior">
      <View style={styles.container}>
        <ImagePicker
          label={INTAKE.EXTERIOR_IMAGE}
          url={intake?.exterior_image?.url}
          photoId={intake?.exterior_image?.id}
          changeHandler={value => onPress(INTAKE.EXTERIOR_IMAGE, value)}
        />
        <View style={styles.content}>
          <InputField
            label="Color"
            value={intake?.exterior_color}
            onChangeText={value => onPress(INTAKE.EXTERIOR_COLOR, value)}
          />
          <InputField
            label="Paint Code"
            value={intake?.exterior_paint_code}
            onChangeText={value => onPress(INTAKE.EXTERIOR_PAINT_CODE, value)}
          />
          <InputField
            label="Trim Code"
            value={intake?.exterior_trim_code}
            onChangeText={value => onPress(INTAKE.EXTERIOR_TRIM_CODE, value)}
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

Exterior.propTypes = {
  intake: PropTypes.object,
  dispatch: PropTypes.func,
};
