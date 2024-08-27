import {Button} from '@common/components';
import {
  ASSIST_STATUS,
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {formatFullDateTime} from '@helpers';
import {API_ENDPOINTS, usePatchMutation} from '@services';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Toast from 'react-native-toast-message';

const ACTION = {
  ACCEPT: 'accept',
  REJECT: 'reject',
};

export function RequestItem({data = {}, refetch}) {
  const [clickedAction, setClickedAction] = useState(null);
  const {
    id,
    status,
    first_name: firstName,
    last_name: lastName,
    created_at: createdAt,
    ro_number: roNumber,
  } = data;
  const {isPending, mutate} = usePatchMutation(
    API_ENDPOINTS.PATCH_ASSISTANCE_REQUEST(id),
    handleSuccess,
    genericErrorHandler,
  );

  function handleSubmit(action) {
    if (isPending) {
      return;
    }
    setClickedAction(action);
    const payload = {action};
    mutate({payload});
  }

  function handleSuccess() {
    refetch();
    const message =
      clickedAction === ACTION.ACCEPT
        ? MESSAGES.SUCCESS_ASSIST_REQ_ACCEPTED
        : MESSAGES.SUCCESS_ASSIST_REQ_DENIED;
    setTimeout(() => {
      Toast.show({type: 'success', text2: message});
    }, 0);
  }

  let backgroundColor = COLORS.BAR_RED_GRADIENT;
  if (status === ASSIST_STATUS.ACCEPTED) {
    backgroundColor = COLORS.BLUE_GRADIENT;
  } else if (status === ASSIST_STATUS.PENDING) {
    backgroundColor = COLORS.BAR_GREEN_GRADIENT;
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.h3}>RO {roNumber}</Text>
        <Button
          gradientColor={backgroundColor}
          contentContainerStyle={styles.btnContainer}
          gradientStyle={styles.btnGradient}
          disabled>
          <Text style={styles.btnText}>
            {status === ASSIST_STATUS.REJECTED ? 'declined' : status}
          </Text>
        </Button>
      </View>
      <View>
        <Text style={styles.text} numberOfLines={2} ellipsizeMode="tail">
          From: {`${firstName} ${lastName}`}
        </Text>
        <Text style={styles.text}>{formatFullDateTime(createdAt)}</Text>
      </View>
      {status === ASSIST_STATUS.PENDING && (
        <View style={styles.requestBtn}>
          <Button
            onPress={() => handleSubmit(ACTION.REJECT)}
            isLoading={clickedAction === ACTION.REJECT && isPending}
            style={styles.flex1}
            contentContainerStyle={styles.actionBtn}
            gradientColor={COLORS.BAR_RED_GRADIENT}>
            <Text style={styles.btnText}>Decline</Text>
          </Button>
          <Button
            onPress={() => handleSubmit(ACTION.ACCEPT)}
            isLoading={clickedAction === ACTION.ACCEPT && isPending}
            style={styles.flex1}
            contentContainerStyle={styles.actionBtn}>
            <Text style={styles.btnText}>Accept</Text>
          </Button>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.BLACK,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    borderRadius: DEFAULT_BORDER_RADIUS,
    padding: 10,
    gap: 10,
    marginVertical: 3,
  },
  h3: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.MEDIUM,
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  btnText: {fontWeight: '500', color: COLORS.WHITE},
  btnContainer: {paddingVertical: 6, paddingHorizontal: 8},
  btnGradient: {borderRadius: 3},
  requestBtn: {alignItems: 'center', flexDirection: 'row', gap: 10, flex: 1},
  flex1: {flex: 1},
  actionBtn: {paddingVertical: 12},
  text: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE_MD,
    color: COLORS.LIGHT_GREY,
  },
});

RequestItem.propTypes = {
  data: PropTypes.object,
  refetch: PropTypes.func,
};
