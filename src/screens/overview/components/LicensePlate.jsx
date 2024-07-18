import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {DateInputField} from './DateInputField';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function LicensePlate() {
  return (
    <Card heading="license plate">
      <View style={styles.container}>
        <ImagePicker />
        <View style={styles.content}>
          <InputField label="License Number" />
          <InputField label="State" />
          <DateInputField label="Expiry" />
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
  condition: PropTypes.number,
};
