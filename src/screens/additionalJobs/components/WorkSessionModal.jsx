import {AppModal, Button} from '@common/components';
import {COLORS, DEFAULT_BORDER_RADIUS, FONTS} from '@constants';
import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {DateTimeInput} from './DateTimeInput';

export function WorkSessionModal({
  showModal,
  setShowModal,
  formValues,
  handleChange,
  formErrors,
  handleSubmit,
  isPending,
}) {
  function closeModal() {
    setShowModal(false);
  }

  return (
    <AppModal
      showModal={showModal}
      closeModal={closeModal}
      containerStyle={styles.container}>
      <DateTimeInput
        label="Start time"
        value={formValues?.startTime}
        isError={formErrors?.startTime || false}
        onChange={value => handleChange('startTime', value)}
      />
      <DateTimeInput
        label="End time"
        value={formValues?.endTime}
        isError={formErrors?.endTime || false}
        onChange={value => handleChange('endTime', value)}
      />
      <View style={styles.btnContainer}>
        <TouchableOpacity
          onPress={closeModal}
          style={[styles.buttonContent, styles.cancelBtn]}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <Button
          isLoading={isPending}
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
  container: {gap: 15, height: 'auto'},
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-end',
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

WorkSessionModal.propTypes = {
  showModal: PropTypes.bool,
  setShowModal: PropTypes.func,
  handleChange: PropTypes.func,
  formValues: PropTypes.object,
  formErrors: PropTypes.object,
  handleSubmit: PropTypes.func,
  isPending: PropTypes.bool,
};
