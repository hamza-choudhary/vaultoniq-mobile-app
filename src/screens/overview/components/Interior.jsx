import PropTypes from 'prop-types';
import {StyleSheet, View} from 'react-native';
import {Card} from './Card';
import {DateInputField} from './DateInputField';
import {ImagePicker} from './ImagePicker';
import {InputField} from './InputField';

export function Interior() {
  return (
    <Card heading="interior">
      <View style={styles.container}>
        <ImagePicker />
        <View style={styles.content}>
          <InputField label="Color" />
          <DateInputField label="Production Date" />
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
  condition: PropTypes.number,
};
