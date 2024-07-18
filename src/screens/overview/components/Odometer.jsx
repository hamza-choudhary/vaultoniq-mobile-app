import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function Odometer() {
  return (
    <Card heading="odometer">
      <View style={styles.container}>
        <ImagePicker />
        <View style={styles.content}>
          <InputField label="Mileage In" />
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
  condition: PropTypes.number,
};
