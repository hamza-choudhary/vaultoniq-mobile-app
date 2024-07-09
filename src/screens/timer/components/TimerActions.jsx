import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  TIME_ACTION,
} from '@constants';
import {API_ENDPOINTS, usePostMutation} from '@services';
import {useJobData} from 'common/hooks';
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
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/Ionicons';

export default function TimerActions() {
  const [action, setAction] = useState(TIME_ACTION.START);
  const {isLoading, data: job} = useJobData();
  const {isPending: startAndStopArePending, mutate: startAndStopMutate} =
    usePostMutation(
      API_ENDPOINTS.POST_BATCH_WORK_SESSION,
      startAndStopSuccessHandler,
      errorHandler,
    );
  const {isPending: resetIsPending, mutate: resetMutate} = usePostMutation(
    API_ENDPOINTS.POST_RESET_TIMER(job?.task_id),
    resetSuccessHandler,
    errorHandler,
  );

  function startAndStopPressHandler() {
    if (startAndStopArePending || isLoading || resetIsPending) {
      return;
    }
    const payload = {task_ids: [job?.task_id], action};
    startAndStopMutate({payload});
  }

  function resetPressHandler() {
    if (startAndStopArePending || isLoading || resetIsPending) {
      return;
    }
    resetMutate({});
  }

  function startAndStopSuccessHandler(_data, variables) {
    setAction(prev =>
      prev === TIME_ACTION.START ? TIME_ACTION.STOP : TIME_ACTION.START,
    );
    //FIXME: update time state and invalidate
    Toast.show({
      type: 'success',
      text2:
        variables.payload.action === TIME_ACTION.START
          ? MESSAGES.TIMER_STARTED
          : MESSAGES.TIMER_STOPPED,
    });
  }

  function resetSuccessHandler() {
    //FIXME: update time state or invalidate
    Toast.show({type: 'success', text2: MESSAGES.TIMER_RESET});
  }

  function errorHandler() {
    Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
  }

  let actionIcon = 'play';
  let gradientColor = COLORS.BAR_GREEN_GRADIENT;
  if (action === TIME_ACTION.STOP) {
    actionIcon = 'square';
    gradientColor = COLORS.BAR_RED_GRADIENT;
  }

  return (
    <View style={styles.container}>
      <View style={styles.btnContainer}>
        {/* FIXME: this condtion should come from parent state */}
        {job?.time_spent > 1 && (
          <TouchableOpacity style={styles.resetBtn} onPress={resetPressHandler}>
            <View style={styles.txtContainer}>
              <FontAwesome name="rotate-left" color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>Reset</Text>
              {resetIsPending && (
                <ActivityIndicator size="small" color={COLORS.WHITE} />
              )}
            </View>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={startAndStopPressHandler}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={gradientColor}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Icon name={actionIcon} color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>{action}</Text>
              {startAndStopArePending && (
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
  },
  btnContainer: {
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
});
