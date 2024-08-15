import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import {useState} from 'react';
import {SafeAreaView, StyleSheet, Text} from 'react-native';
import Toast from 'react-native-toast-message';
import {validateForm} from './components/helper';
import {TaskForm} from './components/TaskForm';
import {TasksList} from './components/TasksList';

export default function AdditionalJobs() {
  const [showList, setShowList] = useState(true);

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
      queryKey: QUERY_KEYS.GET_MISCELLANEOUS,
      exact: true,
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>Additional Tasks</Text>
      <TasksList showList={showList} setShowList={setShowList} />
      <TaskForm
        showList={showList}
        setShowList={setShowList}
        formData={formData}
        handleChange={handleChange}
        validationError={validationError}
        handleSubmit={handleSubmit}
        isPending={isPending}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {color: COLORS.WHITE, fontFamily: FONTS.BOLD, fontSize: FONT_SIZE.LARGE},
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
    gap: 10,
  },
});
