import {AppButton, NavigationButtons} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {
  useGetQuery,
  usePostMutation,
  usePutMutation,
} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import React, {useEffect, useState} from 'react';
import {Alert, StyleSheet, TextInput, View} from 'react-native';

export default function Notes() {
  const [value, setValue] = useState('');
  const {data: job} = useJobData();
  const taskId = job?.task_id;
  const jobId = job?.job_id;

  const {
    data: getData,
    isError: isGetError,
    isLoading,
  } = useGetQuery(
    QUERY_KEYS.GET_WORK_SESSION(taskId),
    API_ENDPOINTS.GET_WORK_SESSION(taskId),
  );

  const workSessionId = getData?.data?.results[0]?.id;
  console.log('work session id: ', workSessionId);
  console.log('taskId: ', taskId);

  const {
    mutate,
    data: putData,
    isError: putError,
    isPending,
  } = usePutMutation(
    API_ENDPOINTS.UPDATE_WORK_SESSION(taskId, workSessionId),
    ({data}) => {
      // on success
      console.log('put data: ', data);
      Alert.alert('notes saved');
    },
  );

  console.log('jobId: ', jobId);

  const STORAGE_KEY = `notesData${jobId}`;

  useEffect(() => {
    // Retrieve stored notes data when component mounts
    AsyncStorage.getItem(STORAGE_KEY)
      .then(data => {
        if (data) {
          console.log('data: ', data);
          const storedNotes = JSON.parse(data);
          console.log('storedNotes: ', storedNotes);
          setValue(storedNotes);
        }
      })
      .catch(error => console.error('Error retrieving data:', error));
  }, [jobId]);

  console.log('value: ', value);

  const handleChange = text => {
    setValue(text);
    // Save notes to AsyncStorage
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(text));
  };

  const date = new Date();
  const isoString = date.toISOString();
  console.log('date: ', isoString);

  const handleSaveNotes = () => {
    console.log('session data on notes: ', getData?.data?.results);

    const sessionExists = getData?.data?.results?.length > 0;
    if (!sessionExists)
      return Alert.alert('Session does not exist. Start the timer please');
    else {
      mutate({
        payload: {
          notes: value,
        },
      });
    }

    // const valueTokens = value.split(' ');
    //send the notes to work session
  };

  return (
    <View style={styles.container}>
      <TextInput
        multiline
        style={styles.input}
        placeholder="Add notes"
        placeholderTextColor={COLORS.DEFAULT_BORDER}
        textAlignVertical="top"
        value={value}
        onChangeText={text => handleChange(text)}
      />
      <AppButton btnText={'Save notes'} onPress={handleSaveNotes} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: '5%',
    gap: 20,
  },
  input: {
    flex: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
    borderRadius: 7,
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    // fontSize: 18,
    padding: 20,
  },
});
