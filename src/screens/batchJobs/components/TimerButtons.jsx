import {
  BATCH_ACTION,
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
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
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/Ionicons';

export function TimerButtons({taskIds = [], resetTaskIds}) {
  const queryClient = useQueryClient();
  const {isPending, mutate} = usePostMutation(
    API_ENDPOINTS.POST_BATCH_WORK_SESSION,
    onSuccess,
    onError,
  );

  const [timerAction, setTimerAction] = useState(null);

  function submitHandler(action) {
    if (taskIds.length === 0 || isPending) {
      return;
    }
    const payload = {
      task_ids: taskIds,
      action: action,
    };
    setTimerAction(action);
    mutate({payload});
  }

  function onSuccess(_data, variables) {
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_LIST);
    resetTaskIds(variables.payload.action === BATCH_ACTION.START);
    Toast.show({
      type: 'success',
      text2:
        variables.payload.action === BATCH_ACTION.START
          ? MESSAGES.TIMER_STARTED
          : MESSAGES.TIMER_STOPPED,
    });
  }

  function onError() {
    Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
  }

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => submitHandler(BATCH_ACTION.STOP)}
          style={styles.button}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={COLORS.BAR_RED_GRADIENT}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Icon name="stop-outline" color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>Stop</Text>
              {timerAction === BATCH_ACTION.STOP && isPending && (
                <ActivityIndicator size="small" color={COLORS.WHITE} />
              )}
            </View>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => submitHandler(BATCH_ACTION.START)}
          style={styles.button}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={COLORS.BAR_GREEN_GRADIENT}
            style={styles.gradient}>
            <View style={styles.txtContainer}>
              <Icon name="play-outline" color={COLORS.WHITE} size={20} />
              <Text style={styles.btnTxt}>Start</Text>
              {timerAction === BATCH_ACTION.START && isPending && (
                <ActivityIndicator size="small" color={COLORS.WHITE} />
              )}
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 4,
  },
  button: {
    flex: 1,
  },
  gradient: {
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
  },
  txtContainer: {
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

TimerButtons.propTypes = {
  taskIds: PropTypes.array,
  resetTaskIds: PropTypes.func,
};
