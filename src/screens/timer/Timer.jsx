import {
  Button,
  ErrorContainer,
  LoadingSpinner,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MICROSECOND, ROUTES} from '@constants';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {throttledRefetch} from '@utils';
import {useCallback, useEffect, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import {ManualTimer} from './components/ManualTimer';
import {TimerActions} from './components/TimerActions';
import {TimerDisplay} from './components/TimerDisplay';

export default function Timer() {
  const {
    data: job,
    isLoading: jobIsLoading,
    isError: jobHasError,
  } = useJobData();
  const {
    data: timeRaw,
    isLoading: timeIsLoading,
    isError: timeHasError,
    isRefetching,
    refetch,
  } = useGetQuery(
    QUERY_KEYS.GET_JOB_TIME(job?.job_id),
    API_ENDPOINTS.GET_JOB_TIME(job?.job_id),
    {},
    {enabled: !!job?.job_id},
  );
  const {navigate} = useNavigation();
  const [showManualTimer, setShowManualTimer] = useState(false);
  const [localTime, setLocalTime] = useState(0);
  const [localHasActiveSession, setLocalHasActiveSession] = useState(false);

  const time = timeRaw?.data;
  const jobHasActiveSession = time?.has_active_session || false;
  const jobTimeSpent = time?.time_spent || 0;

  useEffect(() => {
    let intervalId;
    //? whenever localActiveSession changes increment localTime
    if (localHasActiveSession) {
      intervalId = setInterval(() => {
        setLocalTime(prev => +prev + MICROSECOND);
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [localHasActiveSession]);

  useEffect(() => {
    //? whenever data is changed from api update local timer
    setLocalHasActiveSession(jobHasActiveSession);
    setLocalTime(+jobTimeSpent);
  }, [jobHasActiveSession, jobTimeSpent]);

  useFocusEffect(
    useCallback(() => {
      throttledRefetch(refetch);
    }, [refetch]),
  );

  if (jobHasError || timeHasError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  function navigateHandler() {
    navigate(ROUTES.REVIEW, {job: job, time: localTime});
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }>
        <View
          style={[
            styles.timerContainer,
            showManualTimer && styles.displayNone,
          ]}>
          <TimerDisplay localTime={localTime} />
          <TimerActions
            localTime={localTime}
            localHasActiveSession={localHasActiveSession}
            setLocalHasActiveSession={setLocalHasActiveSession}
            setLocalTime={setLocalTime}
            navigateHandler={navigateHandler}
          />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => setShowManualTimer(true)}>
            <View style={styles.txtContainer}>
              <Feather name="edit" color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>Enter Time Manually</Text>
            </View>
          </TouchableOpacity>
        </View>
        {/* Manual Timer */}
        <View style={[!showManualTimer && styles.displayNone]}>
          <ManualTimer
            setLocalTime={setLocalTime}
            setShowManualTimer={setShowManualTimer}
            setLocalHasActiveSession={setLocalHasActiveSession}
          />
        </View>
        {!localHasActiveSession && !showManualTimer && localTime > 1 && (
          <Button
            style={styles.submitBtn}
            gradientColor={COLORS.BLUE_GRADIENT}
            onPress={navigateHandler}>
            <Text style={[styles.btnTxt, styles.submitBtnTxt]}>
              Submit a Report
            </Text>
          </Button>
        )}
        <LoadingSpinner isLoading={jobIsLoading || timeIsLoading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
  },
  scrollView: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  timerContainer: {
    width: '100%',
    alignItems: 'center',
    gap: hp(3),
    flex: 1,
    justifyContent: 'center',
  },
  txtContainer: {
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    textTransform: 'capitalize',
  },
  btn: {width: '80%'},
  displayNone: {display: 'none'},
  submitBtn: {justifyContent: 'flex-end'},
  submitBtnTxt: {paddingHorizontal: 40},
});
