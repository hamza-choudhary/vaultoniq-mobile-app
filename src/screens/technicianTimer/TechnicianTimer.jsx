import {
  ErrorContainer,
  LoadingSpinner,
  RefreshController,
} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MICROSECOND} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {convertTimeToMicroseconds, convertTimeToObject} from '@utils';
import {useEffect, useState} from 'react';
import {SafeAreaView, ScrollView, StyleSheet, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {TimerActions} from './components/TimerActions';
import {TimerDisplay} from './components/TimerDisplay';

export default function TechnicianTimer() {
  const {data, isLoading, isError, isRefetching, refetch} = useGetQuery(
    QUERY_KEYS.GET_ATTENDANCE({}),
    API_ENDPOINTS.GET_ATTENDANCE,
  );
  const [localTime, setLocalTime] = useState(0);
  const [localHasActiveSession, setLocalHasActiveSession] = useState(false);

  const time = data?.data[0];
  const hasActiveSession = time?.has_active_session || false;
  const timeSpent = time?.current_session_time || 0;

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
    setLocalHasActiveSession(hasActiveSession);

    const timeObj = convertTimeToObject(timeSpent);
    const timeInUs = convertTimeToMicroseconds(timeObj);
    setLocalTime(timeInUs);
  }, [hasActiveSession, timeSpent]);

  if (isError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }>
        <View style={styles.timerContainer}>
          <TimerDisplay localTime={localTime} />
          <TimerActions
            localHasActiveSession={localHasActiveSession}
            setLocalHasActiveSession={setLocalHasActiveSession}
          />
        </View>
        <LoadingSpinner isLoading={isLoading} />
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
