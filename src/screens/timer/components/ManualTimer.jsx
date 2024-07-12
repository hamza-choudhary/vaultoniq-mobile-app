import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {convertTimeToMicroseconds, genericErrorHandler} from '@utils';
import {ErrorMessage} from 'common/components';
import {useJobData} from 'common/hooks';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {TimeInput} from './TimeInput';

export function ManualTimer({
  setShowManualTimer,
  setLocalTime,
  setLocalHasActiveSession,
}) {
  const [time, setTime] = useState({hours: '', minutes: '', seconds: ''});
  const [isInputEmpty, setIsInputEmpty] = useState(false);
  const {data: job, isLoading} = useJobData();
  const {isPending, mutate} = usePostMutation(
    API_ENDPOINTS.POST_MANUAL_TIMER(job?.task_id),
    successHandler,
    genericErrorHandler,
  );

  const queryClient = useQueryClient();

  function submitHandler() {
    const timeInMicroseconds = convertTimeToMicroseconds(time);
    if (isLoading || isPending) {
      return;
    }
    if (timeInMicroseconds < 1) {
      setIsInputEmpty(true);
      return;
    }

    const payload = {manual_timer: timeInMicroseconds};
    mutate({payload});
    setIsInputEmpty(false);
  }

  function successHandler() {
    const timeInMicroseconds = convertTimeToMicroseconds(time);
    setLocalTime(timeInMicroseconds);
    setLocalHasActiveSession(false);
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_JOB_TIME(job?.job_id),
      exact: true,
    });
    Toast.show({type: 'success', text2: MESSAGES.TIMER_ADDED_MANUALLY});
    setShowManualTimer(false);
  }

  return (
    <View style={styles.container}>
      <TimeInput time={time} setTime={setTime} isInputEmpty={isInputEmpty} />
      {isInputEmpty && (
        <ErrorMessage
          message={MESSAGES.INPUT_REQUIRED('time')}
          styleContainer={styles.errorText}
        />
      )}
      <View style={styles.btnContainer}>
        <TouchableOpacity
          style={styles.resetBtn}
          onPress={() => setShowManualTimer(false)}>
          <View style={styles.txtContainer}>
            <AntDesign name="left" color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>Back</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={submitHandler}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={COLORS.BLUE_GRADIENT}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Text style={styles.btnTxt}>save</Text>
              {isPending && (
                <ActivityIndicator size="small" color={COLORS.WHITE} />
              )}
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
  },
  btnContainer: {
    marginTop: 80,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionBtn: {
    flex: 1,
  },
  resetBtn: {
    flex: 0.6,
  },
  gradient: {
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
    textTransform: 'capitalize',
  },
  txtContainer: {
    paddingVertical: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  errorText: {
    marginTop: 8,
  },
});

ManualTimer.propTypes = {
  setShowManualTimer: PropTypes.func,
  setLocalHasActiveSession: PropTypes.func,
  setLocalTime: PropTypes.func,
};
