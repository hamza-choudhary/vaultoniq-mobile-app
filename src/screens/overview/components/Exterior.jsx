import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function Exterior() {
  return (
    <Card heading="exterior">
      <View style={styles.container}>
        <ImagePicker />
        <View style={styles.content}>
          <InputField label="Color" />
          <InputField label="Paint Code" />
          <InputField label="Trim Code" />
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
  condition: PropTypes.number,
};
