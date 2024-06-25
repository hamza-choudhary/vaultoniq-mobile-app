import {COLORS} from '@constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Fa6Icon from 'react-native-vector-icons/FontAwesome6';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import TimerModal from '../components/TimerModal';
import {ROUTES} from '@constants/routes';
import {useGetQuery, usePostMutation} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {usePatchMutation} from '@services';
import {AppButton} from 'common/components';

const formatTime = value => (value < 10 ? `0${value}` : value);

const Fa6IconComponent = ({name}) => {
  return <Fa6Icon name={name} size={20} color={'#fff'} />;
};

const AutoTime = ({
  isRunning,
  setIsRunning,
  time,
  setTime,
  setInitialTime,
  setManualTime,
  STORAGE_KEY,
  jobData,
  navigation,
  jobId,
  taskId,
  mutate,
  workSessions,
}) => {
  const [modalAutoVisible, setModalAutoVisible] = useState(false);
  const [modalManualVisible, setModalManualVisible] = useState(false);
  const [latestWorkSession, setLatestWorkSession] = useState(null);

  const formatTime = value => {
    if (value?.length === 2) return value;
    return value < 10 ? `0${value}` : value;
  };

  function findLatestSession(sessions) {
    if (sessions?.length === 0) return null;

    return sessions?.reduce((latest, session) => {
      return new Date(session.started_at) > new Date(latest.started_at)
        ? session
        : latest;
    }, sessions[0]);
  }

  useEffect(() => {
    setLatestWorkSession(findLatestSession(workSessions));
  }, [workSessions]);

  const {
    mutate: patchMutatae,
    data: patchData,
    isPending: isPatchPending,
    isError: isPatchError,
    error: patchError,
  } = usePatchMutation(
    API_ENDPOINTS.UPDATE_WORK_SESSION(taskId, latestWorkSession?.id),
    () => {
      // on Success
    },
  );

  // console.log('autoTime me workSessions: ', workSessions);
  console.log('latest workSession: ', latestWorkSession);

  console.log('autoTime patchIsPending: ', isPatchPending);
  console.log('autoTime patchIsError: ', isPatchError);
  console.log('autoTime patchError: ', JSON.stringify(patchError, null, 2));

  const handleStartStop = () => {
    if (!isRunning) {
      //timer is not runnning and we start it

      const date = new Date();
      const isoString = date.toISOString();
      mutate({
        payload: {
          started_at: isoString,
        },
      });

      setInitialTime(time);
    }

    if (isRunning) {
      // timer is running and we stop it
      const date = new Date();
      const isoString = date.toISOString();
      const formattedTimerTime = `${formatTime(time?.hours)}:${formatTime(
        time?.minutes,
      )}:${formatTime(time?.seconds)}`;
      patchMutatae({
        payload: {
          finished_at: isoString,
          time_spent: formattedTimerTime,
        },
      });
      setModalAutoVisible(true);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime({hours: 0, minutes: 0, seconds: 0});
    AsyncStorage.removeItem(STORAGE_KEY); // Remove stored timer data on reset
  };

  const handlePressAutoModalNo = () => {
    setModalAutoVisible(!modalAutoVisible);
  };
  const handlePressAutoModalYes = () => {
    setModalAutoVisible(!modalAutoVisible);
    if (jobData) {
      navigation.navigate(ROUTES.REVIEW, {
        jobData,
      });
    }
  };
  const handlePressManualModalNo = () => {
    setModalManualVisible(!modalManualVisible);
    setIsRunning(!isRunning);
  };
  const handlePressManualModalYes = () => {
    setModalManualVisible(!modalManualVisible);
    setManualTime(true);
  };

  const handlePressManualTime = () => {
    if (isRunning) {
      setIsRunning(!isRunning);
      setModalManualVisible(true);
    } else {
      setManualTime(true);
    }
  };

  return (
    <>
      <TimerModal
        handlePressModalNo={handlePressAutoModalNo}
        handlePressModalYes={handlePressAutoModalYes}
        modalVisible={modalAutoVisible}
        setModalVisible={setModalAutoVisible}
        text={'Are you done with the service?'}
        jobData={jobData}
        navigation={navigation}
      />
      <TimerModal
        handlePressModalNo={handlePressManualModalNo}
        handlePressModalYes={handlePressManualModalYes}
        modalVisible={modalManualVisible}
        setModalVisible={setModalManualVisible}
        text={
          'Are you sure you want to stop the timer and go for manual time entry?'
        }
      />
      <View style={styles.screenContentCntainer}>
        <Text style={styles.timerText}>
          {formatTime(time.hours)}:{formatTime(time.minutes)}:
          {formatTime(time.seconds)}
        </Text>
        <View style={styles.primaryBtnsContainer}>
          {!isRunning &&
            time.hours !== 0 &&
            time.minutes !== 0 &&
            time.seconds !== 0 && (
              <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
                <Fa6IconComponent name={'arrow-rotate-left'} />
                <Text style={styles.buttonText}>Reset</Text>
              </TouchableOpacity>
            )}
          <TouchableOpacity
            onPress={handleStartStop}
            style={[styles.startBtn, isRunning && styles.stopBtn]}>
            <Fa6IconComponent name={isRunning ? 'stop' : 'play'} />
            <Text style={styles.buttonText}>
              {isRunning ? 'Stop' : 'Start'} Timer
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.resetBtn}
          onPress={handlePressManualTime}>
          <MCIcon name="square-edit-outline" size={20} color={COLORS.WHITE} />
          <Text style={styles.buttonText}>Enter time manually</Text>
        </TouchableOpacity>

        {!isRunning &&
          (time.hours > 0 || time.minutes > 0 || time.seconds > 0) && (
            <AppButton
              btnText={'Proceed to Review'}
              width={wp(90)}
              onPress={() => {
                navigation.navigate(ROUTES.REVIEW, {
                  jobData,
                });
              }}
            />
          )}
      </View>
    </>
  );
};

export default AutoTime;

const styles = StyleSheet.create({
  screenContentCntainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: '5%',
  },
  timerText: {
    fontSize: hp(11),
    color: COLORS.WHITE,
  },
  primaryBtnsContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 20,
    alignItems: 'center',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  startBtn: {
    flex: 1,
    padding: '5%',
    backgroundColor: COLORS.BTN_GREEN,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
  },
  stopBtn: {
    backgroundColor: '#9b2e28',
  },
  buttonText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
});
