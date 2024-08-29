import {Button} from '@common/components';
import {useJobData} from '@common/hooks';
import {ASSIST_STATUS, COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {API_ENDPOINTS, usePostMutation} from '@services';
import {showToastAtEnd} from '@utils';
import PropTypes from 'prop-types';
import {StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export function SearchItem({item, disabled = false, refetch}) {
  const {
    email,
    first_name: firstName,
    last_name: lastName,
    id,
    status = '',
  } = item;
  const {isPending, mutate} = usePostMutation(
    API_ENDPOINTS.POST_ASSIST_INVITE,
    handleSuccess,
    handleError,
  );
  const {data: job} = useJobData();
  const taskId = job?.task_id;

  function pressHandler() {
    if (isPending || !taskId) {
      return;
    }
    const payload = {assistant: id, task: taskId};
    mutate({payload});
  }

  function handleSuccess() {
    refetch();
    showToastAtEnd({type: 'success', text2: MESSAGES.SUCCESS_ASSIST_INVITE});
  }

  function handleError(error) {
    let toast = {type: 'error', text2: MESSAGES.ERRORS.API};
    if (error?.response?.status === 406) {
      toast = {type: 'error', text2: MESSAGES.ERROR_ASSIST_INVITE};
    }
    showToastAtEnd(toast);
  }

  let isDisabled = true;
  let buttonText = status;
  let backgroundColor = COLORS.BLUE_GRADIENT;

  if (!status || status === ASSIST_STATUS.REJECTED) {
    buttonText = 'Invite';
    isDisabled = false;
    if (disabled) {
      backgroundColor = COLORS.BAR_RED_GRADIENT;
    }
  } else if (status === ASSIST_STATUS.PENDING) {
    backgroundColor = COLORS.BAR_GREEN_GRADIENT;
  }

  if (disabled) {
    buttonText = status;
    isDisabled = true;
  }

  return (
    <View style={styles.item}>
      <View style={[styles.avatarContainer, styles.flex1]}>
        <View style={styles.avatar}>
          <Icon name="person-circle" size={50} color={COLORS.GREY} />
        </View>
        <View style={styles.flex1}>
          <Text style={styles.text}>
            {firstName} {lastName}
          </Text>
          <Text
            style={[styles.text, styles.textSecondary]}
            numberOfLines={3}
            ellipsizeMode="tail">
            {email}
          </Text>
        </View>
      </View>
      <Button
        onPress={isDisabled ? () => {} : pressHandler}
        gradientColor={backgroundColor}
        contentContainerStyle={styles.buttonContent}
        gradientStyle={styles.gradientStyle}
        isLoading={isPending}
        disabled={isDisabled}>
        {!isDisabled && (
          <Icon name="person-add-outline" color={COLORS.WHITE} size={20} />
        )}
        <Text style={styles.buttonText}>{buttonText}</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {padding: 0},
  item: {
    flexDirection: 'row',
    marginVertical: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
    gap: 10,
  },
  avatarContainer: {gap: 10, flexDirection: 'row', alignItems: 'center'},
  avatar: {borderRadius: 99},
  name: {flexDirection: 'row', alignItems: 'center'},
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE_MD,
  },
  textSecondary: {color: COLORS.GREY},
  buttonText: {
    fontFamily: FONTS.BASE,
    fontWeight: '400',
    color: COLORS.WHITE,
  },
  buttonContent: {paddingVertical: 6, paddingHorizontal: 10},
  gradientStyle: {borderRadius: 5},
  flex1: {flex: 1},
});

SearchItem.propTypes = {
  item: PropTypes.object,
  disabled: PropTypes.bool,
  refetch: PropTypes.func,
};
