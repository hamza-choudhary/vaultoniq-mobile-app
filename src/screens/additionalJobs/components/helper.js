import {MESSAGES} from '@constants';
import Toast from 'react-native-toast-message';

export function validateForm(inputData, setValidationError) {
  const formErrors = {
    startTime: !inputData.startTime,
    endTime: !inputData.endTime,
    description: !inputData.description,
  };

  if (inputData.startTime && inputData.endTime) {
    const startTime = new Date(inputData.startTime);
    const endTime = new Date(inputData.endTime);
    if (startTime > endTime) {
      formErrors.startTime = true;
      formErrors.endTime = true;
      Toast.show({
        type: 'error',
        text2: MESSAGES.ERROR_MISCELLANEOUS_START_TIME,
      });
    }
  }

  setValidationError(formErrors);
  return !Object.values(formErrors).some(Boolean);
}
