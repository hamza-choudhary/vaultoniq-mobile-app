import {Button, ErrorContainer, LoadingSpinner} from '@common/components';
import {useJobData} from '@common/hooks';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {API_ENDPOINTS, usePutMutation} from '@services';
import {genericErrorHandler} from '@utils';
import {useEffect, useState} from 'react';
import {SafeAreaView, StyleSheet, Text, TextInput} from 'react-native';
import Toast from 'react-native-toast-message';

export default function Notes() {
  const {data: job, isLoading, isError} = useJobData();
  const [notes, setNotes] = useState('');
  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_JOB(job?.job_id),
    handleSuccess,
    genericErrorHandler,
  );
  const notesData = job?.notes;

  function handleChange(inputValue) {
    setNotes(inputValue);
  }

  function handleSubmit() {
    if (isLoading || isPending || !job?.job_id) {
      return;
    }
    mutate({payload: {is_task_finished: false, notes: notes}});
  }

  function handleSuccess() {
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_NOTES_UPDATED});
  }

  useEffect(() => {
    if (!isLoading) {
      setNotes(notesData);
    }
  }, [notesData, isLoading]);

  if (isError) {
    return <ErrorContainer />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        multiline
        style={styles.input}
        placeholder="Add notes"
        placeholderTextColor={COLORS.GREY}
        textAlignVertical="top"
        value={notes}
        onChangeText={text => handleChange(text)}
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Button
        gradientColor={COLORS.BLUE_GRADIENT}
        onPress={handleSubmit}
        isLoading={isPending}>
        <Text style={styles.btn}>Update Notes</Text>
      </Button>
      <LoadingSpinner isLoading={isLoading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 20,
  },
  input: {
    flex: 1,
    borderColor: COLORS.GREY,
    borderWidth: 1,
    borderRadius: DEFAULT_BORDER_RADIUS,
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    padding: 10,
  },
  btn: {fontFamily: FONTS.BASE, fontWeight: '600', color: COLORS.WHITE},
});
