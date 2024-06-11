import {useJobData} from '@common/hooks';
import {COLORS} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {Alert, SafeAreaView, StyleSheet} from 'react-native';
import AutoTime from './sections/Autotime';
import ManualTime from './sections/ManualTime';
import {useGetQuery, usePostMutation} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {API_ENDPOINTS} from '@services/apiEndPoints';

const STORAGE_KEY = 'timerData';

export default function Timer({navigation}) {
  const {data: job} = useJobData();
  const jobId = job?.job_id;
  const taskId = job?.task_id;

  const [time, setTime] = useState({hours: 0, minutes: 0, seconds: 0});
  const [isRunning, setIsRunning] = useState(false);
  const [initialTime, setInitialTime] = useState(null);
  const [manualTime, setManualTime] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const {
    mutate,
    data: postData,
    isError: postError,
    isPending,
  } = usePostMutation(API_ENDPOINTS.CREATE_WORK_SESSION(taskId), ({data}) => {
    //onSucess
    if (showAlert) {
      Alert.alert('Timer has been saved');
      setShowAlert(false);
    }
  });

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => {
          const newSeconds = +prevTime.seconds + 1;
          const newMinutes = +prevTime.minutes + Math.floor(newSeconds / 60);
          const newHours = +prevTime.hours + Math.floor(newMinutes / 60);

          const updatedTime = {
            hours: (newHours % 24).toString(),
            minutes: (newMinutes % 60).toString(),
            seconds: (newSeconds % 60).toString(),
          };

          // Save to AsyncStorage on every second update
          AsyncStorage.setItem(
            `timerData${jobId}`,
            JSON.stringify(updatedTime),
          );

          return updatedTime;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    // Retrieve stored timer data when component mounts
    AsyncStorage.getItem(`timerData${jobId}`)
      .then(data => {
        if (data) {
          const storedTime = JSON.parse(data);
          setTime(storedTime);
        }
      })
      .catch(error => console.error('Error retrieving data:', error));
  }, [jobId]);

  if (manualTime)
    return (
      <ManualTime
        setManualTime={setManualTime}
        time={time}
        setTime={setTime}
        STORAGE_KEY={`timerData${jobId}`}
        taskId={taskId}
        mutate={mutate}
        isPending={isPending}
        setShowAlert={setShowAlert}
      />
    );

  return (
    <SafeAreaView style={styles.container}>
      <AutoTime
        STORAGE_KEY={`timerData${jobId}`}
        isRunning={isRunning}
        setIsRunning={setIsRunning}
        setInitialTime={setInitialTime}
        setTime={setTime}
        time={time}
        setManualTime={setManualTime}
        jobData={job}
        navigation={navigation}
        jobId={jobId}
        taskId={taskId}
        mutate={mutate}
        // getData={getData}
      />

      {/* {!isRunning &&
        (time.hours !== 0 || time.minutes !== 0 || time.seconds !== 0) && (
          <NavigationButtons />
        )} */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
