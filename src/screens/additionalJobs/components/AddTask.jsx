import {
  BackButton,
  Button,
  LabelDateTimeInput,
  LabelInputField,
} from '@common/components';
import {COLORS, FONTS, MESSAGES} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, View, ScrollView} from 'react-native';
import Toast from 'react-native-toast-message';

export function AddTask({showList = true, setShowList, apiParams}) {
  const {isPending, mutate} = usePostMutation(
    API_ENDPOINTS.POST_MISCELLANEOUS,
    handleSuccess,
    genericErrorHandler,
  );
  const queryClient = useQueryClient();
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

  function handleSubmit() {
    if (!validateForm(formData, setValidationError) || isPending) {
      return;
    }
    const payload = {
      start_time: formData.startTime,
      end_time: formData.endTime,
      description: formData.description,
    };

    mutate({payload});
  }

  function handleSuccess() {
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_MISCELLANEOUS_ADDED});
    setFormData({startTime: '', endTime: '', description: ''});
    setValidationError({startTime: false, endTime: false, description: false});
    setShowList(true);
    //FIXME: update start and enddate query params
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_MISCELLANEOUS(apiParams),
      exact: true,
    });
  }

  return (
    <View style={[styles.container, showList && styles.displayNone]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.formContainer}>
          <LabelDateTimeInput
            label="Start time"
            value={formData?.startTime}
            onChange={value => handleChange('startTime', value)}
            isError={validationError.startTime}
          />
          <LabelDateTimeInput
            label="End time"
            value={formData?.endTime}
            onChange={value => handleChange('endTime', value)}
            isError={validationError.endTime}
          />
          <LabelInputField
            label="Description"
            value={formData?.description}
            onChangeText={value => handleChange('description', value)}
            isError={validationError.description}
            multiline
            style={styles.descriptionInput}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <BackButton
          style={styles.backButton}
          onPress={() => setShowList(true)}
        />
        <Button
          onPress={handleSubmit}
          isLoading={isPending}
          gradientColor={COLORS.BLUE_GRADIENT}
          style={styles.submitButton}>
          <Text style={styles.buttonText}>Submit</Text>
        </Button>
      </View>
    </View>
  );
}

function validateForm(inputData, setValidationError) {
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

const styles = StyleSheet.create({
  container: {flex: 1},
  scrollView: {flex: 1},
  scrollViewContent: {flexGrow: 1},
  formContainer: {gap: 20, flex: 1, paddingBottom: 20},
  buttonContainer: {
    flexDirection: 'row',
    gap: 1,
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 10,
  },
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '600', color: COLORS.WHITE},
  submitButton: {flex: 1},
  backButton: {flex: 0.6},
  displayNone: {display: 'none'},
  descriptionInput: {minHeight: 100},
});

AddTask.propTypes = {
  showList: PropTypes.bool,
  setShowList: PropTypes.func,
  apiParams: PropTypes.object,
};
