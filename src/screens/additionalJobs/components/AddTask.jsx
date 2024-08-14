import {BackButton, Button} from '@common/components';
import {COLORS, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import {InputField} from './InputField';
import {TimeInputField} from './TimeInputField';

export function AddTask({showList = true, setShowList}) {
  //TODO: integrate post resquest + redirect user back to list component
  return (
    <View style={[styles.container, showList && styles.displayNone]}>
      <TimeInputField label="Start time" />
      <TimeInputField label="End time" />
      <InputField label="Description" />
      <View style={styles.buttonContainer}>
        <BackButton
          style={styles.backButton}
          onPress={() => setShowList(true)}
        />
        <Button
          gradientColor={COLORS.BLUE_GRADIENT}
          style={styles.submitButton}>
          <Text style={styles.buttonText}>Submit</Text>
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {gap: 20, flex: 1},
  buttonContainer: {flexDirection: 'row', gap: 1, alignItems: 'center'},
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '600', color: COLORS.WHITE},
  submitButton: {flex: 1},
  backButton: {flex: 0.6},
  displayNone: {display: 'none'},
});

AddTask.propTypes = {
  showList: PropTypes.bool,
  setShowList: PropTypes.func,
};
