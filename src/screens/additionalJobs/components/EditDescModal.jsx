import {AppModal, Button, LabelInputField} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONTS} from '@constants';
import {usePatchMutation} from '@services';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

export function EditDescModal({
  showDescModal,
  setShowDescModal,
  description = '',
}) {
  const [formInput, setFormInput] = useState(description);
  const [formError, setFormError] = useState(false);
  // usePatchMutation()

  function closeModal() {
    setShowDescModal(false);
  }

  // function handleSubmit() {
  //   if (description === formInput || isPending) {
  //     return;
  //   }
  //   if (formInput.trim() === '') {
  //     setFormError(true);
  //     return;
  //   }
  // }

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
  showDescModal: PropTypes.bool,
  setShowDescModal: PropTypes.func,
  description: PropTypes.string,
};
