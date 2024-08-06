import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  TECHNICIAN_TIMER_ACTION,
  TIME_ACTION,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePostMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import {Button} from 'common/components';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/Ionicons';

export function TimerActions({
  localHasActiveSession,
  setLocalHasActiveSession,
}) {
  const {isPending, mutate} = usePostMutation(
    API_ENDPOINTS.POST_ATTENDANCE,
    handleSuccess,
    genericErrorHandler,
  );

  const queryClient = useQueryClient();

  function startAndStopPressHandler() {
    if (isPending) {
      return;
    }

    const action = localHasActiveSession
      ? TECHNICIAN_TIMER_ACTION.END
      : TECHNICIAN_TIMER_ACTION.START;

    const payload = {action};
    mutate({payload});
  }

  function handleSuccess(_data, variables) {
    const isStart = variables.payload.action === TECHNICIAN_TIMER_ACTION.START;
    setLocalHasActiveSession(isStart);
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_ATTENDANCE({}),
      exact: true,
    });
    Toast.show({
      type: 'success',
      text2: isStart ? MESSAGES.TIMER_STARTED : MESSAGES.TIMER_STOPPED,
    });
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
        <Button
          style={styles.actionBtn}
          onPress={startAndStopPressHandler}
          gradientColor={gradientColor}
          isLoading={isPending}>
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
  setLocalHasActiveSession: PropTypes.func,
  localHasActiveSession: PropTypes.bool,
};
