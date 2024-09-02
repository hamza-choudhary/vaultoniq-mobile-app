import {AppModal, Button, LabelInputField} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONTS, MESSAGES} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePatchMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler, showToastAtEnd} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

export function EditDescModal({
  showDescModal,
  setShowDescModal,
  description = '',
  workId,
  apiParams,
}) {
  const [formInput, setFormInput] = useState(description);
  const [formError, setFormError] = useState(false);
  const {isPending, mutate} = usePatchMutation(
    API_ENDPOINTS.PATCH_MISCELLANEOUS(workId),
    handleSuccess,
    genericErrorHandler,
  );
  const queryClient = useQueryClient();

  function closeModal() {
    setShowDescModal(false);
  }

  function handleSubmit() {
    if (!workId || description === formInput || isPending) {
      return;
    }
    if (formInput.trim() === '') {
      setFormError(true);
      return;
    }

    mutate({payload: {description: formInput}});
  }

  function handleSuccess() {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_MISCELLANEOUS(apiParams),
      exact: true,
    });
    showToastAtEnd({
      type: 'success',
      text2: MESSAGES.SUCCESS_MISCELLANEOUS_ENTRY_UPDATED,
    });
    setFormError(false);
    setFormInput('');
    closeModal();
  }

  return (
    <AppModal showModal={showDescModal} closeModal={closeModal}>
      <LabelInputField
        label="Description"
        value={formInput}
        onChangeText={value => setFormInput(value)}
        isError={formError}
        multiline={true}
      />
      <View style={styles.btnContainer}>
        <TouchableOpacity
          onPress={closeModal}
          style={[styles.buttonContent, styles.cancelBtn]}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <Button
          isLoading={isPending}
          disabled={isPending}
          onPress={handleSubmit}
          gradientColor={COLORS.BLUE_GRADIENT}
          contentContainerStyle={styles.buttonContent}>
          <Text style={styles.buttonText}>Update</Text>
        </Button>
      </View>
    </AppModal>
  );
}

const styles = StyleSheet.create({
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-end',
    marginTop: 15,
  },
  buttonContent: {paddingVertical: 10, paddingHorizontal: 10, width: 120},
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '400', color: COLORS.WHITE},
  cancelBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
  },
});

EditDescModal.propTypes = {
  workId: PropTypes.number,
  showDescModal: PropTypes.bool,
  setShowDescModal: PropTypes.func,
  description: PropTypes.string,
  apiParams: PropTypes.object,
};
