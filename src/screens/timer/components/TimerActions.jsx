import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  TIME_ACTION,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {Button} from 'common/components';
import {useJobData} from 'common/hooks';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Icon from 'react-native-vector-icons/Ionicons';

export function TimerActions({
  localTime,
  localHasActiveSession,
  setLocalHasActiveSession,
  setLocalTime,
  navigateHandler,
}) {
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
  const queryClient = useQueryClient();

  function startAndStopPressHandler() {
    if (startAndStopArePending || isLoading || resetIsPending) {
      return;
    }

    const action = localHasActiveSession ? TIME_ACTION.STOP : TIME_ACTION.START;

    if (action === TIME_ACTION.STOP) {
      confirmStopAction();
    } else {
      performAction(action);
    }
  }

  function confirmStopAction() {
    Alert.alert(MESSAGES.ARE_YOU_SURE, MESSAGES.NAVIGATE_REVIEW, [
      {
        text: 'No',
        style: 'cancel',
        onPress: () => performAction(TIME_ACTION.STOP),
      },
      {text: 'yes', onPress: () => performAction(TIME_ACTION.STOP, true)},
    ]);
  }

  function performAction(action, doNavigate = false) {
    const payload = {task_ids: [job?.task_id], action};
    startAndStopMutate({payload, successValues: doNavigate});
  }

  function resetPressHandler() {
    if (startAndStopArePending || isLoading || resetIsPending) {
      return;
    }
    resetMutate({});
  }

  function startAndStopSuccessHandler(_data, variables) {
    const isStart = variables.payload.action === TIME_ACTION.START;
    setLocalHasActiveSession(isStart);
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_JOB_TIME(job?.job_id),
      exact: true,
    });
    Toast.show({
      type: 'success',
      text2: isStart ? MESSAGES.TIMER_STARTED : MESSAGES.TIMER_STOPPED,
    });

    const {successValues: doNavigate} = variables;

    if (doNavigate) {
      navigateHandler();
    }
  }

  function resetSuccessHandler() {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_JOB_TIME(job?.job_id),
      exact: true,
    });
    setLocalTime(0);
    setLocalHasActiveSession(false);
    Toast.show({type: 'success', text2: MESSAGES.TIMER_RESET});
  }

  function errorHandler() {
    Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
  }

  let btnText = TIME_ACTION.START;
  let actionIcon = 'play';
  let gradientColor = COLORS.BAR_GREEN_GRADIENT;

  if (localHasActiveSession) {
    actionIcon = 'square';
    gradientColor = COLORS.BAR_RED_GRADIENT;
    btnText = TIME_ACTION.STOP;
  }

  return (
    <View style={styles.container}>
      <View style={styles.btnContainer}>
        {localTime > 1 && (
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
        <Button
          style={styles.actionBtn}
          onPress={startAndStopPressHandler}
          gradientColor={gradientColor}
          isLoading={startAndStopArePending}>
          <View style={styles.txtContainer}>
            <Icon name={actionIcon} color={COLORS.WHITE} size={20} />
            <Text style={styles.btnTxt}>{btnText}</Text>
          </View>
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {width: '100%'},
  btnContainer: {flexDirection: 'row', alignItems: 'center', gap: 6},
  actionBtn: {flex: 1},
  resetBtn: {flex: 0.6},
  gradient: {borderRadius: DEFAULT_BORDER_RADIUS},
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
    textTransform: 'capitalize',
  },
  txtContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

TimerActions.propTypes = {
  localTime: PropTypes.number,
  setLocalHasActiveSession: PropTypes.func,
  setLocalTime: PropTypes.func,
  localHasActiveSession: PropTypes.bool,
  navigateHandler: PropTypes.func,
};
