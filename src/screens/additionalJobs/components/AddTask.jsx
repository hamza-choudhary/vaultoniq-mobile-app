import {BackButton, Button} from '@common/components';
import {COLORS, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {DateTimeInput} from './DateTimeInput';
import {InputField} from './InputField';

export function AddTask({showList = true, setShowList}) {
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    description: '',
  });

  const [validationError, setValidationError] = useState({
    startTime: false,
    endTime: false,
    description: false,
  });

  function handleChange(name, value) {
    setFormData(prev => ({...prev, [name]: value}));
    setValidationError(prev => ({...prev, [name]: false}));
  }

  function validateForm(inputData) {
    const formErrors = {
      startTime: !inputData.startTime,
      endTime: !inputData.endTime,
      description: !inputData.description,
    };
    setValidationError(formErrors);
    return Object.values(formErrors).some(Boolean);
  }

  function handleSubmit() {
    if (!validateForm(formData)) {
      return;
    }
  }

  //TODO: integrate post resquest + redirect user back to list component
  return (
    <View style={[styles.container, showList && styles.displayNone]}>
      <DateTimeInput
        label="Start time"
        value={formData.startTime}
        onChange={value => handleChange('startTime', value)}
        isError={validationError.startTime}
      />
      <DateTimeInput
        label="End time"
        value={formData.endTime}
        onChange={value => handleChange('endTime', value)}
        isError={validationError.endTime}
      />
      <InputField
        label="Description"
        value={formData.description}
        onChangeText={value => handleChange('description', value)}
        isError={validationError.description}
      />
      <View style={styles.buttonContainer}>
        <BackButton
          style={styles.backButton}
          onPress={() => setShowList(true)}
        />
        <Button
          onPress={handleSubmit}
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
